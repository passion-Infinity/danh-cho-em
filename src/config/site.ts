/**
 * ─────────────────────────────────────────────────────────────
 *  MỘT LÁ THƯ GỬI HUÊ — cấu hình chính (settings + dữ liệu)
 *  Mọi câu chữ nằm ở ./copy.ts. Những chỗ có dấu ✎ là nội dung
 *  mẫu: hãy sửa thành của riêng anh trước khi gửi link.
 * ─────────────────────────────────────────────────────────────
 */

export type GameQuestion = {
  id: string;
  question: string;
  placeholder: string;
  reply: string;
  options: { id: string; label: string }[];
};

export const siteConfig = {
  title: "Gửi Huê — Một lá thư đến sớm trước giờ G",
  description: "Người gửi: Anh Danh. Chạm để mở niêm phong...",
  timezone: "Asia/Ho_Chi_Minh",

  /** Ngày hẹn (YYYY-MM-DD) và giờ bắt đầu. Cũng là sinh nhật em. */
  inviteDate: "2026-12-16",
  startTime: "19:00",
  durationHours: 3,

  /** ✎ Tên hiển thị. Để trống = "Em" / "Anh". */
  names: { her: "Huê", him: "Danh" },

  /**
   * ✎ Nội dung trên tấm vé. Ngày giờ lấy từ inviteDate + startTime ở trên
   * (muốn đổi ngày hay giờ thì sửa hai dòng đó).
   */
  secret: {
    place: "Bí mật. Anh Danh sẽ qua tận nơi đón em",
    dressCode: "Bất cứ bộ đồ nào khiến em thấy mình xinh đẹp và thoải mái nhất",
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
    subject: "Huê vừa chọn xong ba câu anh hỏi",
  },

  /** ✎ Ba câu hỏi ở chặng 3: mỗi câu vài thẻ chọn nhanh + ô tự viết. */
  game: [
    {
      id: "food",
      question: "Nếu được chọn cho vui, tối hôm đó em đang muốn thưởng thức hương vị gì nhất?",
      placeholder: "Hoặc viết món em đang thèm vào đây...",
      reply: "Anh ghi nhận để chấm điểm độ hiểu nhau nha, còn quán thì anh giữ bí mật tới phút chót.",
      options: [
        { id: "grill", label: "Đồ nướng hoặc lẩu ấm áp" },
        { id: "seafood", label: "Hải sản tươi ngon" },
        { id: "european", label: "Bữa tối kiểu Âu lãng mạn" },
        { id: "japanese", label: "Ẩm thực Nhật tinh tế" },
      ],
    },
    {
      id: "activity",
      question: "Sau bữa tối, điều gì sẽ khiến buổi hẹn của tụi mình trọn vẹn hơn?",
      placeholder: "Hoặc một ý tưởng khác của riêng em...",
      reply: "Một lựa chọn rất đúng gu em. Để xem có trùng với lịch trình anh đã sắp xếp không nhé.",
      options: [
        { id: "walk", label: "Dạo phố hóng gió và chụp vài tấm hình" },
        { id: "movie", label: "Cùng xem một bộ phim hay" },
        { id: "chill", label: "Ngồi một góc acoustic hoặc rooftop yên tĩnh" },
        { id: "craft", label: "Cùng làm một món đồ nhỏ kỷ niệm" },
      ],
    },
    {
      id: "gift",
      question: "Quà thì anh đã gói ghém xong xuôi rồi, nhưng nếu được ước thêm một điều nhỏ, em đang thích gì?",
      placeholder: "Hoặc điều em đang thầm mong muốn...",
      reply: "Suỵt, giữ bí mật này giữa hai đứa mình thôi nha.",
      options: [
        { id: "accessory", label: "Một món phụ kiện nhỏ xinh" },
        { id: "perfume", label: "Nước hoa hoặc món đồ chăm sóc bản thân" },
        { id: "trip", label: "Một chuyến đi trốn cùng anh" },
        { id: "together", label: "Chỉ cần ở cạnh anh là đủ rồi" },
      ],
    },
  ] as GameQuestion[],

  storageKey: "a-little-date-for-us:v4",

  /**
   * Nhạc: mặc định là nhạc hộp tự tạo trong trình duyệt (Jingle Bells, Silent Night, We Wish You a Merry Christmas, Happy Birthday).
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
