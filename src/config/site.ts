/**
 * ─────────────────────────────────────────────────────────────
 *  A LITTLE DATE FOR US — cấu hình chính (settings + dữ liệu)
 *  Mọi câu chữ nằm ở ./copy.ts. Những chỗ có dấu ✎ là nội dung
 *  mẫu: hãy sửa thành của riêng anh trước khi gửi link.
 * ─────────────────────────────────────────────────────────────
 */

export type FoodOption = { id: string; label: string; emoji: string };
export type MoodOption = { id: string; label: string; emoji: string };
export type Privilege = { id: string; emoji: string; title: string; text: string };
export type Keepsake = {
  id: string;
  /** Ảnh thật: bỏ file vào /public/memories rồi điền "/memories/01.jpg". Để trống = thẻ chữ. */
  src?: string;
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
   * Nhạc: mặc định là nhạc hộp tự tạo trong trình duyệt (Für Elise, Canon, Greensleeves, Happy Birthday).
   * Muốn dùng bài yêu thích: bỏ mp3 vào /public/music rồi thêm {title, src:"/music/ten.mp3"} vào tracks (phát lần lượt).
   */
  music: { tracks: [] as { title: string; src: string }[] },

  /** Số lần "trốn" tối đa của nút Từ chối trước khi chỉ còn một lựa chọn. */
  maxDodges: 7,

  /** ✎ Những tấm polaroid / thẻ kỷ niệm (4–6 tấm là đẹp). */
  keepsakes: [
    { id: "k1", src: "/memories/01.jpg", emoji: "💐", caption: "Em giơ tay OK, anh thì không OK nổi", back: "Hoa thì anh mua, còn nụ cười này là em tự mang tới. Anh nhận hết, không trả lại đâu." },
    { id: "k2", src: "/memories/02.jpg", emoji: "📚", caption: "Em đọc sách, còn anh đọc em", back: "Em chọn từng cuốn sách rất kỹ. Anh thì chỉ chọn một người, chọn xong là không đổi." },
    { id: "k3", src: "/memories/03.jpg", emoji: "🤝", caption: "Tay em nằm gọn trong tay anh", back: "Em muốn nhìn đi đâu cũng được, miễn đừng buông tay. Anh nắm đủ chặt cho cả hai." },
    { id: "k4", src: "/memories/04.jpg", emoji: "💙", caption: "Trái tim của em, ngón cái của anh", back: "Em gửi anh một trái tim. Anh gửi lại một lời khen duy nhất: em là nhất." },
    { id: "k5", src: "/memories/05.jpg", emoji: "✨", caption: "Đêm lạnh mà có em nên ấm", back: "Đèn thành phố sáng rực nhưng anh không ngắm. Anh còn bận ngắm người đứng cạnh." },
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

  /** ✎ Kho đặc quyền sinh nhật. Mỗi hộp quà nhận ngẫu nhiên 1, rồi nhớ luôn. */
  privileges: [
    { id: "veto", emoji: "👑", title: "Phiếu phủ quyết", text: "Trong ngày sinh nhật, em nói “không” với mọi ý kiến của anh. Anh chỉ được gật." },
    { id: "date2", emoji: "🎟️", title: "Phiếu hẹn thứ hai", text: "Một buổi hẹn nữa: em chọn nơi, chọn giờ, chọn cả món. Anh chỉ phụ trách xách túi và khen em." },
    { id: "song", emoji: "🎵", title: "Bài hát của riêng em", text: "Em chọn một bài, anh nghe hết với vẻ mặt xúc động. Có thể kèm hát nhép nếu em yêu cầu." },
    { id: "photo", emoji: "📸", title: "Nhiếp ảnh gia không lương", text: "Anh chụp đến khi em ưng. Không giới hạn số ảnh, cấm nhăn mặt." },
    { id: "empty", emoji: "🎁", title: "Chiếc hộp trống", text: "Hộp này trống thật. Vì món quà hay nhất đang đứng chờ em trước cửa đó." },
    { id: "dessert", emoji: "🍰", title: "Phần tráng miệng thứ hai", text: "Không ai được hỏi “ăn thêm nữa à?”. Đặc biệt là anh." },
    { id: "hug", emoji: "🤗", title: "Ôm không cần lý do", text: "Dùng lúc nào cũng được. Hiệu lực suốt năm tuổi mới." },
    { id: "letter", emoji: "💌", title: "Lời nhắn niêm phong", text: "Đọc khi em cần được dỗ: “Em giỏi lắm. Em xinh lắm. Anh tự hào về em lắm.” Anh ký tên bảo lãnh." },
    { id: "osin", emoji: "🧺", title: "Anh làm osin một ngày", text: "Rửa chén, xách đồ, tìm chỗ gửi xe, và tuyệt đối không cằn nhằn." },
    { id: "wish", emoji: "🌠", title: "Một điều ước nhỏ", text: "Trong khả năng của anh. Mà với em thì khả năng của anh tự động nở ra." },
  ] satisfies Privilege[],

  /** Gợi ý quà để em chọn (hoặc tự ghi thêm). */
  gifts: [
    { id: "flowers", label: "Hoa", emoji: "💐" },
    { id: "book", label: "Sách", emoji: "📚" },
    { id: "jewelry", label: "Trang sức nhỏ", emoji: "💍" },
    { id: "handmade", label: "Đồ tự làm", emoji: "🧶" },
    { id: "trip", label: "Một chuyến đi", emoji: "🧳" },
    { id: "beauty", label: "Mỹ phẩm / thơm thơm", emoji: "🌸" },
    { id: "experience", label: "Trải nghiệm hai đứa", emoji: "🎟️" },
    { id: "surprise", label: "Anh cứ bất ngờ đi", emoji: "🎁" },
  ] satisfies FoodOption[],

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
