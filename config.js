// EPUB filename only. Leave empty to use the unique file in public/downloads at build time.
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official EPUB 3 package checksum & size (kept in sync with public/downloads/)
  epubSha256: "bddd596a3a63bf32ce887219f30706a70debf6880970844c233ee192519cdb70",
  epubSize: "986.83 KB",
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
