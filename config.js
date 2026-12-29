// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.4-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "190d8ff9d183c6bd7f3eb408e53e799881f2f8f81159b99f24fe32cca7113168",
  epubSize: "950.26 KB",
  epubBytes: 973069,
  manuscriptSha256: "4797fa670f2e24bd136abd7e1ad1f724b027a3f1d983bd6b8fb8bffa7e5f9b3d",
  // Official Complete English Edition EPUB 3 & canonical master (v8.4-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "135a8749758acab0fb49ee8e725b3e0a70071be01589151dd0bf98a8a5e67846",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1082818,
  manuscriptEnSha256: "2692534fdcfd4400ea5d344e28ac8475cf6786eaf19ed8438039d1c03d4611ec",
  epubEnWords: "239,993",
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
