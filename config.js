// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.4-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "16cc40fdb011afc51441ea0bdc259363e57139f6cb1079e7e7a736d1af8c6c4b",
  epubSize: "950.25 KB",
  epubBytes: 973052,
  manuscriptSha256: "af590047268d6fca5670349b7bfe8b1980136dce6bc779b92678c78f405f69dd",
  // Official Complete English Edition EPUB 3 & canonical master (v8.4-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "5659b297131a54b1be37918bd2e8e5ff6111466edd83ced7094783e0cf6a3c89",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1082682,
  manuscriptEnSha256: "b82dde778479f091c3b42394c3052b7f4531cf837e7b61a6e275392d844b6eb7",
  epubEnWords: "239,939",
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
