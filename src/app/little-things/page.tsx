import type { Metadata } from "next";
import LittleThings from "@/lt/LittleThings";

export const metadata: Metadata = {
  title: "The Little Things, Just For You",
  description: "Một câu chuyện nhỏ, một chút bất ngờ, và một ngày dành riêng cho mình.",
  robots: { index: false, follow: false },
};

export default function Page() {
  return <LittleThings />;
}
