/**
 * THE LITTLE THINGS, JUST FOR YOU: cấu hình trải nghiệm.
 * Trang này độc lập với trang sinh nhật. Dấu ✎ là chỗ anh nên thay bằng nội dung thật của hai đứa.
 */
import { siteConfig } from "@/config/site";

export type IconKey =
  | "fish" | "flame" | "soup" | "pizza" | "beef" | "salad" | "sparkles" | "pencil"
  | "cup" | "coffee" | "leaf" | "citrus" | "water"
  | "flower" | "gem" | "heartbeat" | "gift" | "bag"
  | "cafe" | "wine" | "film" | "walk" | "camera" | "waves" | "plane" | "pin";

export type Opt = {
  id: string;
  label: string;
  icon: IconKey;
  /** Cụm từ dùng khi ghép thành câu chuyện ở màn cuối. */
  phrase: string;
  /** Có ô để em tự viết thêm. */
  custom?: boolean;
};

export const FOODS: Opt[] = [
  { id: "seafood", label: "Hải sản", icon: "fish", phrase: "một bàn hải sản tươi" },
  { id: "bbq", label: "Đồ nướng", icon: "flame", phrase: "đồ nướng thơm lừng" },
  { id: "hotpot", label: "Lẩu", icon: "soup", phrase: "nồi lẩu nóng hổi" },
  { id: "japanese", label: "Món Nhật", icon: "fish", phrase: "vài món Nhật tinh tế" },
  { id: "korean", label: "Món Hàn", icon: "beef", phrase: "vài món Hàn cay cay ngọt ngọt" },
  { id: "italian", label: "Món Ý", icon: "pizza", phrase: "một bữa kiểu Ý" },
  { id: "vietnamese", label: "Món Việt", icon: "salad", phrase: "những món Việt quen thuộc" },
  { id: "surprise", label: "Để anh bất ngờ", icon: "sparkles", phrase: "một món anh giữ làm bất ngờ" },
  { id: "other", label: "Món khác", icon: "pencil", phrase: "", custom: true },
];

export const DRINKS: Opt[] = [
  { id: "milktea", label: "Trà sữa", icon: "cup", phrase: "một ly trà sữa" },
  { id: "coffee", label: "Cà phê", icon: "coffee", phrase: "một ly cà phê" },
  { id: "matcha", label: "Matcha", icon: "leaf", phrase: "một ly matcha" },
  { id: "fruittea", label: "Trà trái cây", icon: "citrus", phrase: "một ly trà trái cây" },
  { id: "juice", label: "Nước ép", icon: "water", phrase: "một ly nước ép" },
  { id: "other", label: "Thứ khác", icon: "pencil", phrase: "", custom: true },
];

export const GIFTS: Opt[] = [
  { id: "flowers", label: "Hoa", icon: "flower", phrase: "một bó hoa" },
  { id: "jewelry", label: "Trang sức & phụ kiện", icon: "gem", phrase: "một món trang sức nhỏ" },
  { id: "beauty", label: "Làm đẹp & skincare", icon: "heartbeat", phrase: "một món chăm sóc dành riêng cho em" },
  { id: "handmade", label: "Quà handmade", icon: "gift", phrase: "một món quà tự tay anh làm" },
  { id: "need", label: "Món em đang cần", icon: "bag", phrase: "một món em đang cần" },
  { id: "surprise", label: "Để anh bất ngờ", icon: "sparkles", phrase: "một bất ngờ nhỏ" },
  { id: "other", label: "Điều khác", icon: "pencil", phrase: "", custom: true },
];

export const MOODS: Opt[] = [
  { id: "romantic", label: "Lãng mạn & thanh lịch", icon: "wine", phrase: "dịu dàng" },
  { id: "cozy", label: "Ấm cúng & thư thả", icon: "cafe", phrase: "thư thả" },
  { id: "playful", label: "Vui vẻ & khám phá", icon: "sparkles", phrase: "vui vẻ" },
  { id: "simple", label: "Giản dị & ý nghĩa", icon: "heartbeat", phrase: "giản dị" },
];

export const PLACES: Opt[] = [
  { id: "cafe", label: "Quán cà phê ấm cúng", icon: "cafe", phrase: "ghé một quán cà phê ấm cúng" },
  { id: "restaurant", label: "Nhà hàng lãng mạn", icon: "wine", phrase: "ngồi một nhà hàng thật lãng mạn" },
  { id: "cinema", label: "Rạp chiếu phim", icon: "film", phrase: "cùng xem một bộ phim hay" },
  { id: "shopping", label: "Dạo phố & mua sắm", icon: "bag", phrase: "dạo phố, ghé những cửa hàng em thích" },
  { id: "photo", label: "Góc chụp ảnh đẹp", icon: "camera", phrase: "đi tìm vài góc chụp thật đẹp" },
  { id: "seaside", label: "Đi biển", icon: "waves", phrase: "ra biển hóng gió" },
  { id: "trip", label: "Một chuyến đi ngắn", icon: "plane", phrase: "đi trốn một chuyến thật ngắn" },
  { id: "wishlist", label: "Điều em muốn thử", icon: "pencil", phrase: "", custom: true },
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
    id: "memory",
    photo: "hands",
    position: "50% 60%",
    kicker: "Một kỷ niệm nhỏ",
    caption: "Những lần mình đi cùng nhau",
    back: "Có những buổi đi chơi chẳng có gì đặc biệt, vậy mà anh nhớ lâu hơn cả những ngày lễ lớn. Vì có em đi cạnh.",
  },
  {
    id: "appreciate",
    photo: "bookstore",
    position: "50% 35%",
    kicker: "Điều anh trân trọng",
    caption: "Em tinh tế từng chút một",
    back: "Em chăm chút những điều rất nhỏ và để ý đến cả những thứ người khác bỏ qua. Anh luôn thấy mình được quan tâm thật lòng.",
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
    photo: "seaside",
    position: "50% 70%",
    kicker: "Khoảnh khắc anh mong có",
    caption: "Một khoảng trời rộng, và em",
    back: "Anh muốn ngồi cạnh em, nhìn ra một khoảng trời thật rộng, và chẳng cần nói gì nhiều.",
  },
] as const;

/** ✎ Ba thẻ cào ở cảnh 4. */
export const SCRATCH = [
  { id: "note", kicker: "Một lời nhắn nhỏ", text: "Em không cần phải hoàn hảo để anh thấy em đáng yêu. Cứ là em của những ngày bình thường, vậy là đủ rồi." },
  { id: "treat", kicker: "Một món nhỏ", text: "Một phần đồ ngọt em thích nhất, hôm đó anh mời. Em cứ gọi, không cần nhìn giá." },
  { id: "wish", kicker: "Một điều ước nhỏ", text: "Em ước một điều thật nhỏ cho hôm đó, anh sẽ cố gắng biến nó thành thật. Em cứ nghĩ sẵn nhé." },
] as const;
