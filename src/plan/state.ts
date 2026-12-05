import { DEFAULT_DATE, MAX_DATE } from "./options";
import { isValidISO } from "@/lib/date";

export type DateChoice = "default" | "custom" | "later";

/** Mọi lựa chọn của em, gom một chỗ để lưu và dựng lại bất cứ lúc nào. */
export type Plan = {
  boxOpen: boolean;
  viewed: string[]; // polaroid đã lật
  revealed: string[]; // thẻ cào đã mở
  food: string[];
  foodOther: string;
  drink: string[];
  drinkOther: string;
  gift: string[];
  giftOther: string;
  mood: string[];
  moodOther: string;
  places: string[];
  placesOther: string;
  dateChoice: DateChoice;
  customDate: string;
  confirmed: boolean;
  confirmedAt?: string;
  planAt?: string;
  /** Biên nhận gửi tin, ví dụ "plan:telegram": thử lại cũng không gửi trùng. */
  sentTo: string[];
};

export const emptyPlan = (): Plan => ({
  boxOpen: false, viewed: [], revealed: [],
  food: [], foodOther: "", drink: [], drinkOther: "", gift: [], giftOther: "", mood: [], moodOther: "",
  places: [], placesOther: "", dateChoice: "default", customDate: "", confirmed: false, sentTo: [],
});

const strs = (v: unknown, max = 20): string[] =>
  Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, max) : [];
const str = (v: unknown, max = 120) => (typeof v === "string" ? v.slice(0, max) : "");

/** Đọc dữ liệu từ localStorage một cách phòng thủ: giá trị hỏng không bao giờ làm vỡ trang. */
export function sanitizePlan(raw: unknown): Plan {
  const r = (raw && typeof raw === "object" ? raw : {}) as Record<string, unknown>;
  const customDate = isValidISO(r.customDate) && r.customDate <= MAX_DATE ? (r.customDate as string) : "";
  const dc: DateChoice = r.dateChoice === "custom" || r.dateChoice === "later" ? r.dateChoice : "default";
  return {
    ...emptyPlan(),
    boxOpen: r.boxOpen === true,
    viewed: strs(r.viewed), revealed: strs(r.revealed),
    food: strs(r.food), foodOther: str(r.foodOther),
    drink: strs(r.drink), drinkOther: str(r.drinkOther),
    gift: strs(r.gift), giftOther: str(r.giftOther),
    mood: strs(r.mood), moodOther: str(r.moodOther),
    places: strs(r.places), placesOther: str(r.placesOther),
    dateChoice: dc === "custom" && !customDate ? "default" : dc,
    customDate,
    confirmed: r.confirmed === true,
    confirmedAt: typeof r.confirmedAt === "string" ? r.confirmedAt : undefined,
    planAt: typeof r.planAt === "string" ? r.planAt : undefined,
    sentTo: strs(r.sentTo, 12),
  };
}

/** Ngày hẹn em chọn, hoặc null nếu em muốn quyết định sau. */
export const chosenDate = (p: Plan): string | null =>
  p.dateChoice === "later" ? null : p.dateChoice === "custom" && p.customDate ? p.customDate : DEFAULT_DATE;

/** Những nơi cần cả một ngày: không kịp trong buổi tối 16 (chỉ hẹn được từ 18:30). */
export const FULL_DAY_PLACES = ["seaside", "trip"];

/**
 * Nơi em chọn mà phải để dành cho một ngày khác. Chỉ áp dụng khi em giữ ngày mặc định (tối 16);
 * nếu em đã chọn ngày khác hoặc để quyết định sau thì không có gì bị hoãn.
 */
export const deferredPlaces = (p: Plan): string[] =>
  p.dateChoice === "default" ? p.places.filter((id) => FULL_DAY_PLACES.includes(id)) : [];
