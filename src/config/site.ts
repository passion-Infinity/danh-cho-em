/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE DATE FOR US — cấu hình chính (settings + dữ liệu)
 *  Mọi câu chữ nằm ở ./copy.ts. Những chỗ có dấu ✎ là nội dung
 *  mẫu: hãy sửa thành của riêng anh trước khi gửi link.
 * ─────────────────────────────────────────────────────────────
 */

export type FoodOption = { id: string; label: string; emoji: string };
export type MoodOption = { id: string; label: string; emoji: string };
export type BoxConfig = {
  id: string;
  emoji: string;
  title: string;
  question: string;
  placeholder: string;
  reply: string;
  options: FoodOption[];
};
export type Keepsake = {
  id: string;
  /** Ảnh thật: bỏ file vào /public/memories rồi điền "/memories/01.jpg". */
  src?: string;
  /** Hoặc một cảnh hoạt hình chibi có sẵn (dùng khi không có src). */
  scene?: "winter" | "hands" | "candle" | "bouquet" | "heart";
  emoji: string;
  caption: string;
  /** Mặt sau của tấm polaroid. */
  back: string;
};

export const siteConfig = {
  title: "A Little Date for Us",
  description: "Một lời mời nhỏ, chỉ dành cho em.",
  timezone: "Asia/Ho_Chi_Minh",

  /** Ngày hẹn (YYYY-MM-DD) và giờ bắt đầu. Cũng là sinh nhật em. */
  inviteDate: "2026-12-16",
  startTime: "19:00",
  durationHours: 3,
  /** Ngày cuối em có thể chọn nếu muốn đổi ngày. */
  datePickerMaxDate: "2027-03-31",

  /** ✎ Tên hiển thị trên Golden Pass. Để trống = "Em" / "Anh". */
  names: { her: "", him: "" },

  /** ✎ Thông tin trong thẻ cào bí mật + trên Golden Pass. */
  secret: {
    place: "Bí mật. Chỉ biết nơi đó có ánh nến, có hơi ấm, và có anh ngồi đối diện bé iu",
    dressCode: "Mặc gì cũng xinh. Nhưng nếu có chút lấp lánh thì ánh nến sẽ ghen tị",
    pickup: "18:30. Bé iu cứ thong thả trang điểm nhé, anh đứng chờ trước cửa, chờ bao lâu cũng được",
  },

  /** Chế độ xem của chủ nhà: ?key=<preview.key> (hiện trạng thái gửi mail). */
  preview: { enabled: true, key: "change-me-before-sharing" },

  /** Mật mã mở lời mời (không phân biệt hoa/thường). Chỉ để vui, không phải bảo mật. */
  access: { enabled: true, codes: ["1612"] },

  /** Câu trả lời của em được gửi về mail qua FormSubmit (miễn phí, không cần backend). */
  notify: {
    enabled: true,
    email: "nguyenlamcongdanh02052000@gmail.com",
    endpointId: "94338e6d5a3459690a3518f511a5acc9",
    subject: "Em ấy trả lời rồi! A Little Date for Us",
  },

  storageKey: "a-little-date-for-us:v2",

  /**
   * Nhạc: mặc định là nhạc hộp tự tạo trong trình duyệt (Jingle Bells, Silent Night, We Wish You a Merry Christmas, Happy Birthday).
   * Muốn dùng bài yêu thích: bỏ mp3 vào /public/music rồi thêm {title, src:"/music/ten.mp3"} vào tracks (phát lần lượt).
   */
  music: { tracks: [] as { title: string; src: string }[] },

  /** Số lần "trốn" tối đa của nút Từ chối trước khi chỉ còn một lựa chọn. */
  maxDodges: 7,

  /** ✎ Những tấm polaroid / thẻ kỷ niệm (4–6 tấm là đẹp). */
  keepsakes: [
    { id: "k1", scene: "winter", emoji: "🧣", caption: "Mùa đông này, mình cùng đi nơi thật lạnh nhé", back: "Chuyến đi sắp tới là điều anh mong chờ từng ngày. Được cùng em đến một nơi thật lạnh, anh thấy lòng mình ấm hơn bất cứ mùa nào." },
    { id: "k2", scene: "hands", emoji: "🤝", caption: "Nắm tay em, đi đâu cũng thấy gần", back: "Đường xa cũng được, miễn tay em còn trong tay anh." },
    { id: "k3", scene: "candle", emoji: "🕯️", caption: "Một bàn nhỏ, hai ánh nến", back: "Anh không cần gì nhiều, chỉ cần một chỗ ngồi đối diện em." },
    { id: "k4", scene: "bouquet", emoji: "💐", caption: "Em cười một cái, anh nhẹ cả lòng", back: "Mỗi lần anh hỏi em có chuyện gì, em đều cười thật tươi và vui vẻ. Anh vui lắm, mà cũng nhẹ nhõm lắm." },
    { id: "k5", scene: "heart", emoji: "🤝", caption: "Làm cùng nhau, nghĩ cùng nhau", back: "Khó khăn nào mình cũng ngồi xuống cùng nhau tìm cách. Ưu tiên cho nhau là điều anh luôn đặt lên hàng đầu." },
  ] satisfies Keepsake[],

  /** Những điều dễ thương của mùa đông, để anh biết em thật sự thích gì. */
  winter: [
    { id: "tea", label: "Trà gừng, sữa nóng", emoji: "🍵" },
    { id: "scarf", label: "Khăn len, áo ấm", emoji: "🧣" },
    { id: "movie", label: "Nằm trong chăn xem phim", emoji: "🎬" },
    { id: "walk", label: "Đi dạo đêm se lạnh", emoji: "🌙" },
    { id: "hotfood", label: "Lẩu, cháo, món nóng", emoji: "🍲" },
    { id: "sweet", label: "Bánh ngọt, socola nóng", emoji: "🍫" },
    { id: "book", label: "Sách và nến thơm", emoji: "🕯️" },
    { id: "cuddle", label: "Được ôm cho đỡ lạnh", emoji: "🫶" },
  ] satisfies FoodOption[],

  /** Ba hộp quà bí ẩn: mỗi hộp giấu một câu hỏi nhỏ để anh hiểu em thật sự muốn gì. */
  boxes: [
    {
      id: "trip", emoji: "🧳", title: "Chuyến du lịch em thích",
      question: "Mùa đông này, em muốn cùng anh đến nơi nào?",
      placeholder: "Hoặc một nơi em đã mơ từ lâu…",
      reply: "Anh ghi vào sổ rồi. Nơi này nằm đầu danh sách chuyến đi của anh.",
      options: [
        { id: "dalat", label: "Đà Lạt", emoji: "🌲" }, { id: "sapa", label: "Sa Pa", emoji: "⛰️" },
        { id: "korea", label: "Hàn Quốc ngắm tuyết", emoji: "❄️" }, { id: "japan", label: "Nhật Bản", emoji: "🗻" },
        { id: "sea", label: "Biển yên tĩnh", emoji: "🌊" }, { id: "homestay", label: "Homestay giữa rừng", emoji: "🏡" },
        { id: "decide", label: "Anh chọn đi", emoji: "🎲" },
      ],
    },
    {
      id: "buy", emoji: "🛍️", title: "Món đồ em muốn mua",
      question: "Món nào em đang thầm muốn mua?",
      placeholder: "Món em ngắm mãi mà chưa dám bấm mua…",
      reply: "Anh nhớ rồi. Em đừng mua trước nhé, để anh còn có cái mà bất ngờ.",
      options: [
        { id: "coat", label: "Áo khoác ấm", emoji: "🧥" }, { id: "shoes", label: "Giày mới", emoji: "👟" },
        { id: "bag", label: "Túi xách", emoji: "👜" }, { id: "books", label: "Sách", emoji: "📚" },
        { id: "beauty", label: "Mỹ phẩm, nước hoa", emoji: "🌸" }, { id: "tech", label: "Đồ công nghệ", emoji: "🎧" },
        { id: "home", label: "Đồ trang trí nhà", emoji: "🕯️" },
      ],
    },
    {
      id: "dream", emoji: "🌠", title: "Điều em muốn thực hiện",
      question: "Trong năm tuổi mới, em muốn làm điều gì?",
      placeholder: "Điều em vẫn giữ trong lòng, anh xin được nghe…",
      reply: "Điều này anh xin được cùng em thực hiện, một phần cũng được.",
      options: [
        { id: "far", label: "Đi một chuyến thật xa", emoji: "✈️" }, { id: "learn", label: "Học điều mới", emoji: "🎨" },
        { id: "rest", label: "Nghỉ ngơi thật nhiều", emoji: "😴" }, { id: "cook", label: "Thử nấu món mới", emoji: "🍳" },
        { id: "family", label: "Thêm thời gian cho gia đình", emoji: "🏡" }, { id: "self", label: "Làm một việc vì chính mình", emoji: "💪" },
        { id: "together", label: "Cùng anh làm một điều gì đó", emoji: "💞" },
      ],
    },
  ] satisfies BoxConfig[],


  /** Chọn thêm sau khi em đồng ý — quán là bí mật của anh, em chỉ chọn gu. */
  foods: [
    { id: "seafood", label: "Hải sản", emoji: "🦐" },
    { id: "bbq", label: "Nướng", emoji: "🥩" },
    { id: "hotpot", label: "Lẩu", emoji: "🍲" },
    { id: "japanese", label: "Món Nhật", emoji: "🍣" },
    { id: "korean", label: "Món Hàn", emoji: "🍗" },
    { id: "italian", label: "Món Ý", emoji: "🍝" },
    { id: "vietnamese", label: "Món Việt", emoji: "🍜" },
    { id: "surprise", label: "Anh quyết", emoji: "✨" },
  ] satisfies FoodOption[],

  moods: [
    { id: "cozy", label: "Ấm cúng, yên tĩnh", emoji: "☕" },
    { id: "candlelight", label: "Ánh nến lãng mạn", emoji: "🕯️" },
    { id: "lively", label: "Vui, nhiều năng lượng", emoji: "🎉" },
    { id: "view", label: "Có view đẹp", emoji: "🌇" },
    { id: "anywhere", label: "Đâu cũng được, có anh", emoji: "💗" },
  ] satisfies MoodOption[],
} as const;

export const displayName = {
  her: () => siteConfig.names.her || "Em",
  him: () => siteConfig.names.him || "Anh",
};
