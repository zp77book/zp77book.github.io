// EPUB filename only. Leave empty to use the unique file in public/downloads at build time.
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official EPUB 3 package checksum & size (kept in sync with public/downloads/)
  epubSha256: "febd243df0c03d794d5541d88ecdcaa758641178f67b5bca254b16f6ba938c68",
  epubSize: "985.92 KB",
  // "cc" = CC BY-NC-ND 4.0, "reserved" = 保留所有权利 · 免费阅读
  rights: "cc",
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
