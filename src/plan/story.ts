import { DRINKS, FOODS, GIFTS, MOODS, PLACES, type Opt } from "./options";
import { chosenDate, deferredPlaces, type Plan } from "./state";
import { formatLong, parseISO } from "@/lib/date";

export type Module = { id: string; title: string; text: string };

const pick = (list: Opt[], ids: string[]) => ids.map((i) => list.find((o) => o.id === i)).filter((o): o is Opt => !!o);

/** "a, b và c" */
export function joinVi(items: readonly string[]): string {
  const a = items.filter(Boolean);
  if (a.length <= 1) return a[0] ?? "";
  return `${a.slice(0, -1).join(", ")} và ${a[a.length - 1]}`;
}

/** Cụm từ từ lựa chọn + ô tự viết. */
function phrases(list: Opt[], ids: string[], other: string, otherLead: string): string[] {
  const out = pick(list, ids).filter((o) => !o.custom).map((o) => o.phrase);
  const t = other.trim();
  if ((ids.includes("other") || ids.includes("wishlist")) && t) out.push(`${otherLead} ${t}`);
  return out;
}

export type Story = { opening: string; modules: Module[]; closing: string; seed: string };

/**
 * Ghép các lựa chọn thành một câu chuyện ngắn, mạch lạc (không phải danh sách).
 * Mỗi mô-đun chỉ xuất hiện khi em đã chọn phần tương ứng; ngôi kể là anh nói với em.
 */
export function composeStory(s: Plan): Story {
  const food = phrases(FOODS, s.food, s.foodOther, "món");
  const drink = phrases(DRINKS, s.drink, s.drinkOther, "một ly");
  const gift = phrases(GIFTS, s.gift, s.giftOther, "");
  const later = deferredPlaces(s);
  const places = phrases(PLACES, s.places.filter((i) => !later.includes(i)), s.placesOther, "");
  const laterPhrases = phrases(PLACES, later, "", "");
  const moods = pick(MOODS, s.mood).map((o) => o.phrase);
  if (s.moodOther.trim()) moods.push(s.moodOther.trim());
  const date = chosenDate(s);
  const modules: Module[] = [];

  if (food.length)
    modules.push({
      id: "taste",
      title: "Một chút vị yêu thương",
      text: `Bữa đó mình sẽ có ${joinVi(food)}. Anh giữ bàn trước, em chỉ việc đến và ăn thật ngon.`,
    });
  if (drink.length)
    modules.push({
      id: "coffee",
      title: "Một ly cho em",
      text: `Còn thứ để cầm tay là ${joinVi(drink)}, đúng gu của em.`,
    });
  if (gift.length)
    modules.push({
      id: "surprise",
      title: "Một bất ngờ nhỏ",
      text: `Anh sẽ mang theo ${joinVi(gift)}. Em đoán thử xem lúc nào anh đưa nhé.`,
    });
  if (places.length)
    modules.push({
      id: "somewhere",
      title: "Một nơi có em",
      text: `${later.length ? "Tối hôm đó mình sẽ" : "Rồi mình sẽ"} ${joinVi(places)}, đi chậm thôi, đến đâu hay đến đó.`,
    });
  if (later.length)
    modules.push({
      id: "later",
      title: "Dành cho một ngày khác",
      text: `Còn chuyện ${joinVi(laterPhrases)} thì cần cả một ngày, nên anh để dành cho lần sau. Mình hẹn nhau một ngày thật dài để đi cho đã nhé.`,
    });
  if (moods.length)
    modules.push({
      id: "adventure",
      title: s.dateChoice === "default" ? "Buổi tối của mình" : "Cả ngày của mình",
      text: `${s.dateChoice === "default" ? "Buổi tối hôm đó" : "Cả ngày"} sẽ có nhịp ${joinVi(moods)}, đúng kiểu em muốn.`,
    });

  modules.push({
    id: "day",
    title: "Ngày của riêng mình",
    text: date
      ? s.dateChoice === "default"
        ? `Tối ${parseISO(date).d} tháng ${parseISO(date).m}, từ 18:30, anh dành trọn cho em.`
        : `${formatLong(date)}, anh dành trọn cho em.`
      : "Ngày thì em cứ từ từ nghĩ, lúc nào em sẵn sàng anh cũng sẵn sàng.",
  });

  const sea = s.places.includes("seaside") && !later.length;
  const cafe = s.places.includes("cafe");
  const cinema = s.places.includes("cinema");
  const trip = s.places.includes("trip") && !later.length;
  const opening = later.length
    ? "Có vẻ em muốn đi xa một chút, mà đi xa thì cần cả một ngày."
    : sea
    ? "Có vẻ em muốn một ngày có gió biển."
    : trip
      ? "Có vẻ em muốn đi trốn một chút."
      : cafe
        ? "Có vẻ em thích một ngày chậm rãi, có mùi cà phê."
        : cinema
          ? "Có vẻ em muốn một ngày có phim hay và thật nhiều chuyện để kể."
          : modules.length > 1
            ? "Anh ghép ngày hôm đó từ đúng những gì em chọn."
            : "Em chưa chọn gì nhiều cũng không sao, anh vẫn muốn dành một ngày cho em.";

  const tone = s.mood.includes("romantic")
    ? "Anh muốn hôm đó thật dịu dàng."
    : s.mood.includes("playful")
      ? "Anh hứa hôm đó sẽ có thật nhiều tiếng cười."
      : s.mood.includes("cozy")
        ? "Anh hứa hôm đó sẽ thật thư thả."
        : "Chỉ cần có em là hôm đó đã đủ đẹp.";

  return {
    opening,
    modules,
    closing: tone,
    seed: [s.food, s.drink, s.gift, s.mood, s.places].flat().join("|"),
  };
}

export function storyText(st: Story): string {
  return [st.opening, ...st.modules.map((m) => m.text), st.closing].join(" ");
}
