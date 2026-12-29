// Primary Chinese EPUB filename (kept for backward compatibility; overrides build-time default).
window.ZERO_EPUB = "《零点（ZERO-POINT）》（精修完整版）.epub";
window.ZERO_MUSEUM = {
  // Official Chinese EPUB 3 package & canonical master (v8.5-public, synced with public/downloads/)
  epubUrl: "downloads/《零点（ZERO-POINT）》（精修完整版）.epub",
  epubSha256: "1587fc50de627012a33d5f14ba6995a9158accbf0a8198d60f07db281faf7338",
  epubSize: "948.14 KB",
  epubBytes: 970894,
  manuscriptSha256: "117d6d8bc1013bed1e713e0f5595d5b459fea0fc75ef297f33b38d9a918df4d6",
  // Official Complete English Edition EPUB 3 & canonical master (v8.5-public, synced with public/downloads/)
  epubEnUrl: "downloads/ZERO-POINT (Complete English Edition).epub",
  epubEnSha256: "031ab41728dab02277ff25d82419fd937191af7a6a06be7d6a2266c312cbd478",
  epubEnSize: "1.03 MB",
  epubEnBytes: 1081545,
  manuscriptEnSha256: "c72bb274887728d4cd196f63285d7bd050edd913d739caaf4112df2a28326f13",
  epubEnWords: "239,448",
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
