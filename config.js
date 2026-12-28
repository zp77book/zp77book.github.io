// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.3-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "72f28a33f6f32abec2d98d41314ccc76ec50196760ff825cbe531c558e58471d",
  epubSize: "955.52 KB",
  epubBytes: 978450,
  manuscriptSha256: "349ce69e69bc831fe6c23ba24a0ac8f3202d9bc2b5672e4b883e2da5888f0166",
  // Official Complete English Edition EPUB 3 & canonical master (v8.3-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "de401f7906d658d2b3581bc181d31073e8c210b0203c059a369e2f32180d56ef",
  epubEnSize: "1.04 MB",
  epubEnBytes: 1088026,
  manuscriptEnSha256: "d778131fb30cfae5b3948e92dce151be3994aaf63437d5cc675e85d6ee5e7519",
  epubEnWords: "242,378",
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
