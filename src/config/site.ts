/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE DATE FOR US — cấu hình chính (settings + dữ liệu)
 *  Mọi câu chữ nằm ở ./copy.ts. Những chỗ có dấu ✎ là nội dung
 *  mẫu: hãy sửa thành của riêng anh trước khi gửi link.
 * ─────────────────────────────────────────────────────────────
 */

export const siteConfig = {
  title: "Gửi Huê — Có một chuyện nhỏ anh muốn nói",
  description: "Bé iu mở ra xem nha, mất 1 phút của em thôi...",
  timezone: "Asia/Ho_Chi_Minh",

  /** Ngày hẹn (YYYY-MM-DD) và giờ bắt đầu. Dịp Giáng sinh của hai đứa. */
  inviteDate: "2026-12-16",
  startTime: "18:30",
  durationHours: 3,

  /** ✎ Tên hiển thị trên Golden Pass. Để trống = "Em" / "Anh". */
  names: { her: "Huê", him: "Danh" },

  /** ✎ Thông tin trong thẻ cào bí mật + trên Golden Pass. */
  secret: {
    place: "Bí mật tới phút chót",
    dressCode: "Chỉ cần bé iu thật xinh",
    pickup: "18:30. Bé iu cứ thong thả trang điểm nhé, anh đứng chờ trước cửa, chờ bao lâu cũng được",
  },

  /** Chế độ xem của chủ nhà: ?key=<preview.key> (hiện trạng thái gửi mail). */
  preview: { enabled: true, key: "change-me-before-sharing" },

  /** Mật mã mở lời mời (không phân biệt hoa/thường). Chỉ để vui, không phải bảo mật. */
  access: { enabled: true, codes: ["1612"] },

  /**
   * ✎ Nơi nhận câu trả lời của em, gửi ngầm (không hiện gì trên màn hình em).
   * Điền kênh nào thì dùng kênh đó, có thể bật nhiều kênh cùng lúc:
   *  A) Telegram Bot: botToken + chatId (tạo bot qua @BotFather; chatId lấy từ @userinfobot).
   *     Lưu ý: web tĩnh nên token nằm trong mã nguồn, ai xem được repo đều thấy.
   *     Hãy dùng một bot riêng chỉ để nhận tin này, và để repo ở chế độ private nếu được.
   *  B) webhookUrl: Formspree / Web3Forms / Google Apps Script (nhận POST JSON).
   *  C) Email qua FormSubmit (đang dùng): email + endpointId.
   */
  notify: {
    enabled: true,
    telegram: { botToken: "9288872315:AAHdQknzTsoKXsTrsoToTl4IJljGw_SKYJM", chatId: "8801141369" },
    webhookUrl: "",
    email: "nguyenlamcongdanh02052000@gmail.com",
    endpointId: "94338e6d5a3459690a3518f511a5acc9",
    subject: "Huê vừa chọn xong kế hoạch ♡",
  },


  storageKey: "a-little-date-for-us:v3",

  /**
   * Nhạc: mặc định là nhạc hộp tự tạo trong trình duyệt (trộn ngẫu nhiên nhiều bài Giáng sinh: Jingle Bells, Silent Night, Deck the Halls, Rudolph, Santa Claus Is Comin' to Town, O Christmas Tree, Joy to the World...).
   * Muốn dùng bài yêu thích: bỏ mp3 vào /public/music rồi thêm {title, src:"/music/ten.mp3"} vào tracks (phát lần lượt).
   */
  music: { tracks: [] as { title: string; src: string }[] },
} as const;

export const displayName = {
  her: () => siteConfig.names.her || "Em",
  him: () => siteConfig.names.him || "Anh",
  /** Chữ ký cuối thiệp: "Anh Danh" (hoặc "Anh" nếu không điền tên). */
  sign: () => (siteConfig.names.him ? `Anh ${siteConfig.names.him}` : "Anh"),
};
