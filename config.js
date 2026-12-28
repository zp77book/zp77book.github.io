// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.2-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "02bbdcc3db4c7b35828c2d411fe37f3828c19889ea3fa9264f4fda32aa7efe1d",
  epubSize: "984.76 KB",
  epubBytes: 1008393,
  manuscriptSha256: "4159fd172bd07d668383dacd86a0674ed1b31899abccb7e4c803a5c00ca626ac",
  // Official Complete English Edition EPUB 3 & canonical master (v8.2-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "53dddfc5a054b60276faea89ca7195f5d945180ec7d34985fff21443c3fd4271",
  epubEnSize: "1.07 MB",
  epubEnBytes: 1118856,
  manuscriptEnSha256: "86bc209ed932043e9677f48b9c2b59fba0ed9d04530deb1a1fe3467c97169925",
  epubEnWords: "256,158",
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
