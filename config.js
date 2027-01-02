// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.5-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "f47181a1a11ef951d2d623933bb6a1086e1fce590abac622c663d101dffed78f",
  epubSize: "947.22 KB",
  epubBytes: 969951,
  manuscriptSha256: "d51b7035a061f5b151a26fac6d7eaf48ba69714e2406e7f8f80bef7cffdf4439",
  // Official Complete English Edition EPUB 3 & canonical master (v8.5-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "1c820b8f2e8de0aeb8d3d926c76e16fdf395cf9248d63b26fecd2f8b6ae01688",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1081569,
  manuscriptEnSha256: "406950f18aef230065041b41d282695f794e740a5f243a9a7fc762ec71d5559f",
  epubEnWords: "239,494",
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
