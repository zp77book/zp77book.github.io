const o="https://cdn.jsdelivr.net/pyodide/v0.27.5/full/",n=`${o}pyodide.mjs`,i=`
import io, json, math, contextlib, traceback
import numpy as np

GRAVITY = 9.81
AIR_DENSITY = 1.225
DT = 0.001
DURATION = 4.5
FAULT_TIME = 0.5
LANE_HALF_WIDTH = 1.75
CURRENT_TAU = 0.00045
CORNERING_GAIN = 25.0
IMPACT_MASS = 10.0
IMPACT_TAU = 0.045

def _ou_gust(n, dt, seed):
    decay = math.exp(-dt / 0.18)
    b0 = math.sqrt(1.0 - decay * decay)
    z = np.random.default_rng(int(seed)).standard_normal(n)
    out = np.empty(n, dtype=float)
    y = 0.0
    for i in range(n):
        y = b0 * float(z[i]) + decay * y
        out[i] = y
    return out

def _run_user_controller(user_code, v0_kph, mu, wind_ms, seed, enable_decel):
    stdout_buf = io.StringIO()
    ns = {"math": math, "np": np}
    with contextlib.redirect_stdout(stdout_buf):
        exec(user_code, ns)
    fn = ns.get("allocate_wheel_torques")
    if not callable(fn):
        raise ValueError("Your Python code must define allocate_wheel_torques(state, params) -> (t_fl, t_fr, t_rl, t_rr)")

    mass = 1420.0
    iz = 2180.0
    lf = 1.32
    lr = 1.43
    wb = lf + lr
    h = 0.82
    rw = 0.33
    cd_a = 0.68
    cl_a = 1.25
    df_front = 0.45
    af_side = 2.05
    cy_max = 1.10
    x_cp = 0.24
    c_roll = 0.012
    t_motor_max = 850.0
    kp_y, kp_psi, kd_r = 0.016, 0.55, 0.09
    max_steer, max_steer_rate, tau_steer = 0.22, 0.45, 0.045
    wx = (lf, lf, -lr, -lr)
    wy = (h, -h, h, -h)

    n_steps = round(DURATION / DT) + 1
    t = np.arange(n_steps, dtype=float) * DT
    packet = np.sin(np.pi * t / DURATION) ** 2
    gust = _ou_gust(n_steps, DT, seed)
    wind_factor = -(1.0 + 0.11 * gust * packet)
    camber = packet * 0.019 * np.sin(4.1 * t)
    grade = packet * 0.027 * np.sin(3.4 * t)
    elapsed = np.maximum(0.0, t - FAULT_TIME)
    impact = np.where(t >= FAULT_TIME, np.exp(-elapsed / IMPACT_TAU) / IMPACT_TAU, 0.0)
    kick = -0.017 * (1.0 - np.exp(-elapsed / 0.02)) * np.exp(-elapsed / 0.35)

    aero = AIR_DENSITY * af_side * cy_max
    vx = float(v0_kph) / 3.6
    force0 = aero * vx * float(wind_ms)
    down0 = 0.5 * AIR_DENSITY * cl_a * vx * vx
    front0 = mass * GRAVITY * lr / wb + df_front * down0
    rear0 = mass * GRAVITY + down0 - front0
    frac = (lr + x_cp) / wb
    psi0 = math.atanh(min(0.90, (1.0 - frac) * force0 / (mu * rear0))) / CORNERING_GAIN
    delta0 = math.atanh(min(0.90, frac * force0 / (mu * front0))) / CORNERING_GAIN - psi0

    psi = psi0
    vy = -vx * math.tan(psi)
    delta = delta0
    y = 0.0
    r = 0.0

    delay = round(0.28 / DT)
    delayed = [0.0] * delay
    torque = [0.0, 0.0, 0.0, 0.0]
    current_gain = -math.expm1(-DT / CURRENT_TAU)
    alarm = False
    first_alarm = None
    counter = 0
    alarm_steps = round(0.04 / DT)

    max_y = 0.0
    max_r = 0.0
    peak_e = 0.0
    max_rho = 0.0
    min_avg_m = 1.0
    max_viol = 0.0

    # Downsample indices to 60 Hz (271 frames)
    total_out = round(DURATION * 60)
    keep = set()
    for k in range(total_out + 1):
        keep.add(min(n_steps - 1, round(k * (n_steps - 1) / total_out)))
    keep.add(n_steps - 1)

    t_o, vx_o, vy_o, y_o, psi_o, r_o, d_o, w_o, e_o = [], [], [], [], [], [], [], [], []
    fx_o, fy_o, fz_o, rho_o, tq_o = [], [], [], [], []

    params = {
        "mass": mass, "iz": iz, "lf": lf, "lr": lr, "half_track": h,
        "rw": rw, "t_motor_max": t_motor_max, "mu": float(mu),
        "gravity": GRAVITY, "cornering_gain": CORNERING_GAIN,
        "enable_decel": bool(enable_decel),
    }

    v0_mps = float(v0_kph) / 3.6
    with contextlib.redirect_stdout(stdout_buf):
        for i in range(n_steps):
            now = float(t[i])
            failed = now >= FAULT_TIME
            wind_y = float(wind_ms) * float(wind_factor[i])
            sn = math.sin(psi)
            cs = math.cos(psi)
            ydot = vx * sn + vy * cs
            ua = vx - wind_y * sn
            va = vy - wind_y * cs
            fa = -aero * abs(ua) * va
            ma = x_cp * fa
            drag = 0.5 * AIR_DENSITY * cd_a * ua * math.hypot(ua, va)
            down = 0.5 * AIR_DENSITY * cl_a * (ua if ua > 0.0 else 0.0) ** 2
            c_ang = float(camber[i])
            g_ang = float(grade[i])
            weight = mass * GRAVITY * math.cos(c_ang) * math.cos(g_ang)
            front = 0.5 * (weight * lr / wb + df_front * down)
            rear = 0.5 * (weight + down) - front
            fz = (front, front, rear, rear)
            cap = [front * mu, 0.0 if failed else front * mu, rear * mu, rear * mu]

            j = i % delay
            cmd = max(-max_steer, min(max_steer, delta0 + delayed[j] + float(kick[i])))
            delayed[j] = -kp_y * y - kp_psi * (psi - psi0) - kd_r * r
            delta += DT * max(-max_steer_rate, min(max_steer_rate, (cmd - delta) / tau_steer))

            sd = math.sin(delta)
            cd = math.cos(delta)
            fy = [0.0, 0.0, 0.0, 0.0]
            budget = [0.0, 0.0, 0.0, 0.0]
            for wi in range(4):
                alp = -math.atan2(vy + wx[wi] * r, max(vx - wy[wi] * r, 1.0))
                if wi < 2:
                    alp += delta
                fyi = cap[wi] * math.tanh(CORNERING_GAIN * alp)
                fy[wi] = fyi
                b_sq = cap[wi] * cap[wi] - fyi * fyi
                budget[wi] = math.sqrt(b_sq) if b_sq > 0.0 else 0.0

            fx_hold = drag + c_roll * weight + mass * GRAVITY * math.sin(g_ang)
            lat_load = fa + mass * GRAVITY * math.sin(c_ang)
            imp_mz = -h * IMPACT_MASS * v0_mps * float(impact[i])

            state = {
                "t": now, "vx": vx, "vy": vy, "y": y, "ydot": ydot,
                "psi": psi, "r": r, "delta": delta, "wind_y": wind_y,
                "aero_force": fa, "aero_moment": ma, "lateral_load": lat_load,
                "fx_hold": fx_hold, "fz": fz, "fy": tuple(fy),
                "fx_budget": tuple(budget), "cap": tuple(cap),
                "fault_active": failed, "alarm_active": alarm,
            }
            out_t = fn(state, params)
            if len(out_t) != 4:
                raise ValueError("allocate_wheel_torques must return 4 torques (t_fl, t_fr, t_rl, t_rr)")
            t_req = [max(-t_motor_max, min(t_motor_max, float(x))) for x in out_t]
            if failed:
                t_req[1] = 0.0

            # Real combined-slip friction circle enforcement: over-commanding torque clips total force & steals lateral grip!
            fx = [0.0, 0.0, 0.0, 0.0]
            fy_eff = [0.0, 0.0, 0.0, 0.0]
            rho = [0.0, 0.0, 0.0, 0.0]
            peak = 0.0
            rho_sum = 0.0
            for wi in range(4):
                if cap[wi] <= 1e-9:
                    fx[wi] = 0.0
                    fy_eff[wi] = 0.0
                    rho[wi] = 0.0
                else:
                    fx_w = torque[wi] / rw
                    fy_w = fy[wi]
                    mag = math.hypot(fx_w, fy_w)
                    if mag > cap[wi]:
                        sc = cap[wi] / mag
                        fx_w *= sc
                        fy_w *= sc
                        mag = cap[wi]
                    fx[wi] = fx_w
                    fy_eff[wi] = fy_w
                    r_w = mag / (mu * fz[wi])
                    rho[wi] = r_w
                    if r_w > peak:
                        peak = r_w
                    rho_sum += r_w
                    exc = mag - mu * fz[wi]
                    if exc > max_viol:
                        max_viol = exc

            if failed:
                if peak > max_rho:
                    max_rho = peak
                avg_m = 1.0 - rho_sum / 3.0
                if avg_m < min_avg_m:
                    min_avg_m = avg_m

            if peak >= 0.95:
                counter += 1
            else:
                counter = 0
            if counter >= alarm_steps:
                alarm = True
                if first_alarm is None:
                    first_alarm = now

            energy = 0.5 * (mass * (ydot * ydot + (1.4 * y) ** 2) + iz * r * r)
            if abs(y) > max_y:
                max_y = abs(y)
            if abs(r) > max_r:
                max_r = abs(r)
            if energy > peak_e:
                peak_e = energy

            if i in keep:
                t_o.append(round(now, 4))
                vx_o.append(round(vx, 4))
                vy_o.append(round(vy, 4))
                y_o.append(round(y, 4))
                psi_o.append(round(psi, 4))
                r_o.append(round(r, 4))
                d_o.append(round(delta, 4))
                w_o.append(round(wind_y, 4))
                e_o.append(round(energy, 4))
                fx_o.append([round(x, 4) for x in fx])
                fy_o.append([round(x, 4) for x in fy_eff])
                fz_o.append([round(x, 4) for x in fz])
                rho_o.append([round(x, 4) for x in rho])
                tq_o.append([round(rw * x, 4) for x in fx])

            bx = [cd * fx[0] - sd * fy_eff[0], cd * fx[1] - sd * fy_eff[1], fx[2], fx[3]]
            by = [sd * fx[0] + cd * fy_eff[0], sd * fx[1] + cd * fy_eff[1], fy_eff[2], fy_eff[3]]
            ax = (bx[0] + bx[1] + bx[2] + bx[3] - fx_hold) / mass
            ay = (by[0] + by[1] + by[2] + by[3] + lat_load) / mass
            mz_t = ma + imp_mz
            for wi in range(4):
                mz_t += wx[wi] * by[wi] - wy[wi] * bx[wi]
            dr = mz_t / iz

            if i + 1 < n_steps:
                vx_n = max(0.5, vx + DT * (ax + r * vy))
                vy_n = vy + DT * (ay - r * vx)
                vx, vy = vx_n, vy_n
                y += DT * ydot
                psi += DT * r
                r += DT * dr
                for wi in range(4):
                    torque[wi] += current_gain * (t_req[wi] - torque[wi])
                if failed:
                    torque[1] = 0.0

    label = "FRICTION_CIRCLE_SATURATED -> EARLY_DECEL_REQUEST" if alarm else "FAULT_ISOLATED_3WD"
    payload = {
        "schema": "zptel/v1.0",
        "engine": "pyodide/python-sandbox",
        "model": "storm",
        "scenario": "custom",
        "label": f"Live Python Sandbox · {v0_kph:.0f} km/h · mu={mu:.2f} · wind={wind_ms:.0f} m/s",
        "v0_kph": float(v0_kph),
        "mu": float(mu),
        "wind_ms": float(wind_ms),
        "seed": int(seed),
        "fault_time_s": FAULT_TIME,
        "duration_s": DURATION,
        "sample_hz": 60,
        "zero_ring_enabled": True,
        "controller": "pyodide-custom",
        "metrics": {
            "max_abs_y_m": max_y,
            "final_abs_y_m": abs(y),
            "max_abs_yaw_rate_rad_s": max_r,
            "final_abs_yaw_rate_rad_s": abs(r),
            "max_healthy_rho": max_rho,
            "min_single_wheel_margin": 1.0 - max_rho,
            "min_avg_margin": min_avg_m,
            "max_friction_violation_n": max(0.0, max_viol),
            "peak_energy_j": peak_e,
            "final_energy_j": e_o[-1],
            "final_speed_kph": vx * 3.6,
            "lane_departed": max_y > LANE_HALF_WIDTH,
            "boundary_alarm_triggered": alarm,
            "boundary_alarm_time_s": first_alarm,
            "boundary_alarm_label": label,
        },
        "t": t_o, "vx": vx_o, "vy": vy_o, "y": y_o, "psi": psi_o, "r": r_o,
        "delta": d_o, "wind_y": w_o, "v_lyap": e_o,
        "wheels": {"fx": fx_o, "fy": fy_o, "fz": fz_o, "rho": rho_o, "torque": tq_o},
    }
    return json.dumps({"telemetry": payload, "stdout": stdout_buf.getvalue()})
`;let a=null;self.onmessage=async s=>{const e=s.data;if(e.type==="init"){try{self.postMessage({type:"progress",pct:15,stage:"fetch"});const _=await import(n);self.postMessage({type:"progress",pct:48,stage:"runtime"});const t=_.loadPyodide;a=await t({indexURL:o}),self.postMessage({type:"progress",pct:76,stage:"numpy"}),await a.loadPackage("numpy"),self.postMessage({type:"progress",pct:92,stage:"plant"}),await a.runPythonAsync(i),self.postMessage({type:"ready"})}catch(_){const t=_ instanceof Error?_.message:String(_);self.postMessage({type:"init-error",offline:/fetch|network|import|load/i.test(t),message:t})}return}if(e.type==="run"){if(!a){self.postMessage({type:"run-error",id:e.id,message:"Pyodide runtime not initialized"});return}const _=performance.now();try{a.globals.set("_user_code",e.code),a.globals.set("_v0_kph",e.v0_kph),a.globals.set("_mu",e.mu),a.globals.set("_wind_ms",e.wind_ms),a.globals.set("_seed",e.seed),a.globals.set("_enable_decel",e.enable_decel);const t=await a.runPythonAsync("_run_user_controller(_user_code, _v0_kph, _mu, _wind_ms, _seed, _enable_decel)"),r=JSON.parse(t);self.postMessage({type:"run-ok",id:e.id,elapsedMs:Math.round(performance.now()-_),telemetry:r.telemetry,stdout:r.stdout})}catch(t){const r=t instanceof Error?t.message:String(t);self.postMessage({type:"run-error",id:e.id,elapsedMs:Math.round(performance.now()-_),message:r})}}};
