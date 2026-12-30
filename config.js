// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.5-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "1906e013c541bc3bbbdd5a0195aa18548735b0085b1e8ba5f39f6f50a44ab64c",
  epubSize: "949.72 KB",
  epubBytes: 972512,
  manuscriptSha256: "7e040ecbd27ffbde7b58bd7fdd4f8199668e4b7346e9d4f7ecb6beb344efdc4d",
  // Official Complete English Edition EPUB 3 & canonical master (v8.5-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "659bad56143a3509de90b5fadbad8e26aeb36266f87c081c57341921f8c6c8ed",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1084242,
  manuscriptEnSha256: "84a0eca824ff1f21c8a66188af5f1e110bbb94b2ed658e7a20f428878e30d73e",
  epubEnWords: "240,658",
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
