/**
 * Nội dung các lựa chọn, thẻ kỷ niệm và thẻ cào của chương 2 đến 6.
 * Dấu ✎ là chỗ anh nên thay bằng nội dung thật của hai đứa.
 */
import { siteConfig } from "@/config/site";

export type Opt = {
  id: string;
  label: string;
  /** Hình minh họa trên thẻ chọn và tông màu (độ HSL) của thẻ. */
  emoji: string;
  hue: number;
  /** Cụm từ dùng khi ghép thành câu chuyện ở màn cuối. */
  phrase: string;
  /** Có ô để em tự viết thêm. */
  custom?: boolean;
};

export const FOODS: Opt[] = [
  { id: "seafood", label: "Hải sản", emoji: "🦐", hue: 345, phrase: "một bàn hải sản tươi" },
  { id: "bbq", label: "Đồ nướng", emoji: "🍖", hue: 22, phrase: "đồ nướng thơm lừng" },
  { id: "hotpot", label: "Lẩu", emoji: "🍲", hue: 38, phrase: "nồi lẩu nóng hổi" },
  { id: "japanese", label: "Món Nhật", emoji: "🍣", hue: 150, phrase: "vài món Nhật tinh tế" },
  { id: "korean", label: "Món Hàn", emoji: "🥘", hue: 190, phrase: "vài món Hàn cay cay ngọt ngọt" },
  { id: "italian", label: "Món Ý", emoji: "🍝", hue: 215, phrase: "một bữa kiểu Ý" },
  { id: "vietnamese", label: "Món Việt", emoji: "🍜", hue: 265, phrase: "những món Việt quen thuộc" },
  { id: "surprise", label: "Để anh bất ngờ", emoji: "🎁", hue: 300, phrase: "một món anh giữ làm bất ngờ" },
  { id: "other", label: "Món khác", emoji: "✍️", hue: 330, phrase: "", custom: true },
];

export const DRINKS: Opt[] = [
  { id: "milktea", label: "Trà sữa", emoji: "🧋", hue: 345, phrase: "một ly trà sữa" },
  { id: "coffee", label: "Cà phê", emoji: "☕", hue: 22, phrase: "một ly cà phê" },
  { id: "matcha", label: "Matcha", emoji: "🍵", hue: 38, phrase: "một ly matcha" },
  { id: "fruittea", label: "Trà trái cây", emoji: "🍹", hue: 150, phrase: "một ly trà trái cây" },
  { id: "juice", label: "Nước ép", emoji: "🧃", hue: 190, phrase: "một ly nước ép" },
  { id: "other", label: "Thứ khác", emoji: "✍️", hue: 215, phrase: "", custom: true },
];

export const GIFTS: Opt[] = [
  { id: "flowers", label: "Hoa", emoji: "💐", hue: 345, phrase: "một bó hoa" },
  { id: "jewelry", label: "Trang sức & phụ kiện", emoji: "💍", hue: 22, phrase: "một món trang sức nhỏ" },
  { id: "beauty", label: "Làm đẹp & skincare", emoji: "🧴", hue: 38, phrase: "một món chăm sóc dành riêng cho em" },
  { id: "handmade", label: "Quà handmade", emoji: "🧶", hue: 150, phrase: "một món quà tự tay anh làm" },
  { id: "need", label: "Món em đang cần", emoji: "🛍️", hue: 190, phrase: "một món em đang cần" },
  { id: "surprise", label: "Để anh bất ngờ", emoji: "🎁", hue: 215, phrase: "một bất ngờ nhỏ" },
  { id: "other", label: "Điều khác", emoji: "✍️", hue: 265, phrase: "", custom: true },
];

export const MOODS: Opt[] = [
  { id: "romantic", label: "Lãng mạn & thanh lịch", emoji: "🕯️", hue: 345, phrase: "dịu dàng" },
  { id: "cozy", label: "Ấm cúng & thư thả", emoji: "🧸", hue: 22, phrase: "thư thả" },
  { id: "playful", label: "Vui vẻ & khám phá", emoji: "🎡", hue: 38, phrase: "vui vẻ" },
  { id: "simple", label: "Giản dị & ý nghĩa", emoji: "🌿", hue: 150, phrase: "giản dị" },
];

export const PLACES: Opt[] = [
  { id: "cafe", label: "Quán cà phê ấm cúng", emoji: "☕", hue: 345, phrase: "ghé một quán cà phê ấm cúng" },
  { id: "restaurant", label: "Nhà hàng", emoji: "🍷", hue: 22, phrase: "ngồi một nhà hàng thật lãng mạn" },
  { id: "cinema", label: "Rạp chiếu phim", emoji: "🎬", hue: 38, phrase: "cùng xem một bộ phim hay" },
  { id: "shopping", label: "Dạo phố & mua sắm", emoji: "🛍️", hue: 150, phrase: "dạo phố, ghé những cửa hàng em thích" },
  { id: "photo", label: "Góc chụp ảnh đẹp", emoji: "📸", hue: 190, phrase: "đi tìm vài góc chụp thật đẹp" },
  { id: "seaside", label: "Đi biển", emoji: "🌊", hue: 215, phrase: "ra biển hóng gió" },
  { id: "trip", label: "Một chuyến đi ngắn", emoji: "✈️", hue: 265, phrase: "đi trốn một chuyến thật ngắn" },
  { id: "wishlist", label: "Điều em muốn thử", emoji: "✍️", hue: 300, phrase: "", custom: true },
];

/** Ngày mặc định của buổi hẹn (đổi ở đây nếu cần). */
export const DEFAULT_DATE = siteConfig.inviteDate;
export const DEFAULT_TIME = siteConfig.startTime;
/** Ngày xa nhất em có thể chọn. */
export const MAX_DATE = "2027-12-31";

export const photo = (name: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/little-things/${name}.jpg`;

/** ✎ Bốn tấm polaroid ở cảnh 2. Thay ảnh trong public/little-things và sửa chữ cho đúng kỷ niệm của hai đứa. */
export const MEMORIES = [
  {
    id: "journey",
    photo: "backdrop",
    position: "50% 28%",
    kicker: "Hành trình của chúng mình",
    caption: "Từ cấp ba đến bây giờ",
    back: "Không biết em còn nhớ không, tụi mình đã nắm tay nhau từ hồi cấp ba rồi. Cũng từng có những lần trẻ con, chưa biết nhường nhịn, và cả những lúc tưởng chừng như hai đứa chẳng hợp nhau. Rồi đến năm ba đại học, mọi thứ dần khác đi: mình trưởng thành hơn, biết lắng nghe và quan tâm nhau nhiều hơn. Chỉ là nghĩ lại, anh vẫn thấy hơi tiếc vì tụi mình chưa có nhiều khoảnh khắc ngọt ngào bên nhau, ít những tấm hình kỷ niệm, và cũng ít những buổi hẹn hò đúng nghĩa. Từ nay về sau, anh muốn cùng em bù đắp hết những điều đó, để hai đứa có thêm thật nhiều kỷ niệm đáng nhớ.",
  },
  {
    id: "memory",
    photo: "hands",
    position: "50% 60%",
    kicker: "Một kỷ niệm nhỏ",
    caption: "Những lần đi cùng nhau",
    back: "Dạo gần đây hai đứa bận túi bụi nên không có nhiều thời gian đi chơi cùng nhau. Nhưng lần nào đi với em, anh cũng thấy vui và hạnh phúc.",
  },
  {
    id: "appreciate",
    photo: "bookstore",
    position: "50% 35%",
    kicker: "Điều anh trân trọng",
    caption: "Em được là chính mình",
    back: "Em chăm chút từng điều nhỏ mà người khác hay bỏ qua. Được thấy em là chính mình, anh cũng vui lắm, vì anh biết mình không phải là rào cản của em.",
  },
  {
    id: "smile",
    photo: "aquarium",
    position: "50% 55%",
    kicker: "Điều làm anh mỉm cười",
    caption: "Lúc em vui",
    back: "Chỉ cần thấy em cười là mệt mấy anh cũng quên mất. Nụ cười của em là thứ anh muốn giữ lại nhiều nhất.",
  },
  {
    id: "wish",
    photo: "wish",
    position: "50% 60%",
    kicker: "Khoảnh khắc anh mong có",
    caption: "Một khoảng trời rộng, và em",
    back: "Anh muốn ngồi cạnh em, nhìn ra một khoảng trời thật rộng, và chẳng cần nói gì nhiều.",
  },
] as const;

/** ✎ Ba thẻ cào ở cảnh 4. */
export const SCRATCH = [
  { id: "note", kicker: "Một lời nhắn nhỏ", text: "Em không cần phải hoàn hảo để anh thấy em đáng yêu. Cứ là em của những ngày bình thường, vậy là đủ rồi." },
  { id: "treat", kicker: "Hộp quà bí mật", text: "Anh đã chuẩn bị sẵn một hộp quà cho em. Bên trong là gì thì đến hôm đó em sẽ biết, không được đoán trước nha." },
  { id: "wish", kicker: "Một điều ước nhỏ", text: "Em ước một điều thật nhỏ cho hôm đó nhé. Anh sẽ cùng em cố gắng biến nó thành thật." },
] as const;
