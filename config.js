// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.5-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "f03a074999f17c8def38c49e9478f3d4cfeba2da8a3efbb33e244ba41d71cc8a",
  epubSize: "949.11 KB",
  epubBytes: 971891,
  manuscriptSha256: "667ccb4d311027f16129efba116fd85e38e9909cf3c0904d3fe60df3b99dc73f",
  // Official Complete English Edition EPUB 3 & canonical master (v8.5-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "9046a1dcd22f5b731f516995da0c24f1dc48b8a743d099564a976b09df104788",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1083574,
  manuscriptEnSha256: "322d518c470289ec321cdbe46f345c773abf9477849e431ca49eecf88890c617",
  epubEnWords: "240,385",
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
