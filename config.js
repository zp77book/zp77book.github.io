// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.1-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "150abf1f9a79a69309dc6c78ef5cbfe7e795ea86776a5728c4fc7df53be26de4",
  epubSize: "984.77 KB",
  epubBytes: 1008409,
  manuscriptSha256: "1aab05fcbc0f306b17c43b1ebd74ee109a0a48833ffbb1ee692ca80cf8369d59",
  // Official Complete English Edition EPUB 3 & canonical master (v8.1-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "45f57e69bc42ab879690094e46503fcfaa8f32a5831a1dc9c84c63e0290437e0",
  epubEnSize: "1.07 MB",
  epubEnBytes: 1118924,
  manuscriptEnSha256: "a3e0fda65fc252d366e8e57304a9d495f25e1475928d767421ec96d7212bb8f0",
  epubEnWords: "256,160",
  // "reserved" = 保留所有权利 · 免费个人阅读（All Rights Reserved）
  rights: "reserved",
  // Copyright registration number. Leave empty to display "著作权登记办理中".
  copyrightRegNo: "",
  // Optional mirror download URL (http/https). Leave empty to hide.
  mirrorUrl: "",
  // Reader guestbook / errata discussion board (external link only on user click).
  discussionsUrl: "https://github.com/zp77book/zp77book.github.io/discussions",
  // Optional errata email address (mailto:). Leave empty to hide.
  errataEmail: "",
  // Optional Cloudflare Web Analytics token. Leave empty for zero external requests.
  // Only loaded when non-empty AND served over https:.
  cloudflareAnalyticsToken: "",
  // Optional local voice clips relative to index.html. Put audio files under public/voices/.
  optionalVoiceClips: { m0000: "", m0200: "", m1240: "", m2638: "", m2908: "", m2929: "", m2932: "" }
};
