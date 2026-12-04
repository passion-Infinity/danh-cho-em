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
   * Nhạc: mặc định là nhạc hộp tổng hợp ngay trong trình duyệt (không cần file).
   * Muốn dùng bài của riêng mình: bỏ file mp3 vào /public/music rồi điền đường dẫn.
   */
  music: { ambientSrc: "", festiveSrc: "" },

  /** Số lần "trốn" tối đa của nút Từ chối trước khi chỉ còn một lựa chọn. */
  maxDodges: 7,

  /** ✎ Những tấm polaroid / thẻ kỷ niệm (4–6 tấm là đẹp). */
  keepsakes: [
    { id: "k1", emoji: "🌙", caption: "Lần đầu mình nói chuyện đến khuya", back: "Hôm đó anh đã biết: người này anh muốn nghe thêm cả đời." },
    { id: "k2", emoji: "🍜", caption: "Bữa ăn không cần chọn nhà hàng", back: "Ngồi đâu cũng ngon, miễn là em ngồi đối diện." },
    { id: "k3", emoji: "🚗", caption: "Những chuyến anh làm tài xế", back: "Đón bé iu đi vui vẻ, đưa bé iu về bình an. Chức vụ này anh không nhường ai." },
    { id: "k4", emoji: "✨", caption: "Em lúc cười", back: "Cái này không chụp lại được. Anh nhớ bằng tim." },
  ] satisfies Keepsake[],

  /** ✎ Kho đặc quyền sinh nhật. Mỗi hộp quà nhận ngẫu nhiên 1, rồi nhớ luôn. */
  privileges: [
    { id: "veto", emoji: "👑", title: "Quyền phủ quyết", text: "Hôm nay em nói không với bất kỳ ý kiến nào của anh. Anh chỉ được gật." },
    { id: "driver", emoji: "🚗", title: "Tài xế riêng 24h", text: "Đón đưa tận cửa, mở cửa xe, và không được than xa." },
    { id: "photo", emoji: "📸", title: "Nhiếp ảnh gia không lương", text: "Anh chụp cho đến khi em ưng. Không giới hạn số ảnh, không được nhăn mặt." },
    { id: "song", emoji: "🎵", title: "Điểm bài", text: "Em chọn một bài, anh phải nghe hết với vẻ mặt đầy xúc động." },
    { id: "dessert", emoji: "🍰", title: "Phần tráng miệng thứ hai", text: "Không ai được hỏi 'ăn thêm nữa à?' Đặc biệt là anh." },
    { id: "hug", emoji: "🤗", title: "Ôm không cần lý do", text: "Dùng lúc nào cũng được, hiệu lực trong cả năm tuổi mới." },
    { id: "late", emoji: "⏰", title: "Quyền đến muộn 15 phút", text: "Chỉ hôm nay thôi. Anh sẽ kiên nhẫn đứng đợi và không nhắn tin giục." },
    { id: "wish", emoji: "🌠", title: "Một điều ước nhỏ", text: "Trong khả năng của anh. Với em thì khả năng của anh tự động nở ra." },
  ] satisfies Privilege[],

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
