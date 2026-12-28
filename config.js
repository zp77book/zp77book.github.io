// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.3-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "3c3e78690f4aeffeb5db142c8e7c3c6ea6b8d7d3c3fcbfc0690b445429ce5b2e",
  epubSize: "955.51 KB",
  epubBytes: 978445,
  manuscriptSha256: "0febe641b09e283db4b6dbab9c95c5b38e6d9be5d586e2c8b0034e22cae7a5b0",
  // Official Complete English Edition EPUB 3 & canonical master (v8.3-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "29bde4cd298a3d2d2dae5a3ef4419ac3cbeecaee9afd1ff11d24118a03d1bda0",
  epubEnSize: "1.04 MB",
  epubEnBytes: 1088037,
  manuscriptEnSha256: "1f91376d992b0f0b6085a77221d121771f1ef7c474aea031e888c86f5d35bf26",
  epubEnWords: "242,388",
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
