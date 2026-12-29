// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.5-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "f43fe020b8efdc32642efaa678e4c2db7213edb77f38c3fb0a6fa158bb9f4789",
  epubSize: "949.22 KB",
  epubBytes: 972002,
  manuscriptSha256: "65866daa1b1edcfe5e15d24caa969c29fcb48e44c9398ff679eb38143f7b1dfe",
  // Official Complete English Edition EPUB 3 & canonical master (v8.5-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "727b0ebf5ea7d3d7fa5eb841cee1c06b13313bd0a7f411ce8ab99e5cd2dfb316",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1083711,
  manuscriptEnSha256: "1b6f122558e4a6a0a294908bbe4a0839558a5fbcf577ef924da04d6eb05da5be",
  epubEnWords: "240,423",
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
