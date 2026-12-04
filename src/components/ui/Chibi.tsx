"use client";

type Mood = "happy" | "plead" | "wink";
export type Accessory = "none" | "scarf" | "bouquet";

function Face({ cx, mood }: { cx: number; mood: Mood }) {
  const eye = (x: number, closed = false) =>
    closed ? (
      <path d={`M${x - 7} 99 q7 6 14 0`} stroke="#2b1d1a" strokeWidth="3" strokeLinecap="round" fill="none" />
    ) : (
      <g className="chibi-blink">
        <ellipse cx={x} cy={98} rx={mood === "plead" ? 7.5 : 5.5} ry={mood === "plead" ? 9 : 7} fill="#2b1d1a" />
        <circle cx={x - 2} cy={95} r={mood === "plead" ? 3 : 1.9} fill="#fff" />
        {mood === "plead" && <circle cx={x + 2.5} cy={101} r={1.4} fill="#fff" />}
      </g>
    );
  return (
    <g>
      <circle cx={cx - 31} cy={110} r={9} fill="#ff8fa3" opacity={0.5} />
      <circle cx={cx + 31} cy={110} r={9} fill="#ff8fa3" opacity={0.5} />
      {eye(cx - 18)}
      {eye(cx + 18, mood === "wink")}
      {mood === "plead" ? (
        <path d={`M${cx - 6} 118 q6 -5 12 0`} stroke="#8a4b45" strokeWidth="2.6" strokeLinecap="round" fill="none" />
      ) : (
        <path d={`M${cx - 8} 114 q8 9 16 0`} stroke="#8a4b45" strokeWidth="2.8" strokeLinecap="round" fill="#e86a7a" />
      )}
    </g>
  );
}

function Person({ cx, who, mood, acc }: { cx: number; who: "her" | "him"; mood: Mood; acc: Accessory }) {
  const her = who === "her";
  const shirt = her ? "url(#shirtHer)" : "url(#shirtHim)";
  return (
    <g>
      {/* hair behind head */}
      {her && (
        <path d={`M${cx - 56} 100 C${cx - 64} 36 ${cx + 64} 36 ${cx + 56} 100 L${cx + 62} 158 C${cx + 30} 170 ${cx - 30} 170 ${cx - 62} 158 Z`} fill="url(#hair)" />
      )}
      {/* legs / skirt */}
      <ellipse cx={cx} cy={200} rx={36} ry={15} fill={her ? "#241d2c" : "#1e1a26"} />
      {/* body */}
      <ellipse cx={cx} cy={168} rx={41} ry={38} fill={shirt} />
      <ellipse cx={cx - 14} cy={150} rx={14} ry={8} fill="#fff" opacity={0.18} />
      {/* arms */}
      <circle cx={cx - 40} cy={166} r={13} fill={shirt} />
      <circle cx={cx + 40} cy={166} r={13} fill={shirt} />
      {acc === "scarf" && (
        <g>
          <ellipse cx={cx} cy={138} rx={36} ry={11} fill={her ? "#d94f6b" : "#e0653f"} />
          <rect x={cx + 14} y={140} width={13} height={34} rx={6} fill={her ? "#c23c5a" : "#cc532f"} />
          <rect x={cx + 14} y={158} width={13} height={4} fill="#fff" opacity={0.35} />
        </g>
      )}
      {acc === "bouquet" && (
        <g>
          <path d={`M${cx - 6} 160 L${cx + 46} 160 L${cx + 20} 206 Z`} fill="#f7f1ff" />
          <path d={`M${cx + 20} 206 L${cx + 14} 196 L${cx + 26} 196 Z`} fill="#9fd6e8" />
          {[[cx + 2, 152, "#e63b5a"], [cx + 18, 146, "#ff8fb0"], [cx + 34, 153, "#e63b5a"], [cx + 10, 160, "#ffd1de"], [cx + 28, 160, "#ff8fb0"]].map(([x, y, c], i) => (
            <circle key={i} cx={x as number} cy={y as number} r={9} fill={c as string} />
          ))}
        </g>
      )}
      {/* head */}
      <circle cx={cx} cy={95} r={52} fill="url(#skin)" />
      <ellipse cx={cx - 18} cy={66} rx={16} ry={9} fill="#fff" opacity={0.22} />
      {/* hair top / bangs */}
      <path
        d={
          her
            ? `M${cx - 53} 92 C${cx - 55} 36 ${cx + 55} 36 ${cx + 53} 92 C${cx + 36} 68 ${cx + 15} 78 ${cx} 62 C${cx - 15} 78 ${cx - 36} 68 ${cx - 53} 92 Z`
            : `M${cx - 53} 92 C${cx - 58} 32 ${cx + 58} 32 ${cx + 53} 92 C${cx + 42} 68 ${cx - 42} 68 ${cx - 53} 92 Z`
        }
        fill="url(#hair)"
      />
      <ellipse cx={cx - 14} cy={50} rx={14} ry={5} fill="#fff" opacity={0.2} />
      <Face cx={cx} mood={mood} />
    </g>
  );
}

/** A chubby, glossy 3D-ish cartoon couple, drawn in SVG (decorative). */
export default function ChibiCouple({
  him = "happy",
  her = "happy",
  only,
  acc = "none",
  className = "",
}: {
  him?: Mood;
  her?: Mood;
  /** Draw just one of them (zoomed in). */
  only?: "her" | "him";
  acc?: Accessory;
  className?: string;
}) {
  return (
    <svg viewBox={only === "her" ? "10 0 180 222" : only === "him" ? "170 0 180 222" : "0 0 360 222"} role="img" aria-label="Hai bạn nhỏ hoạt hình đang nắm tay nhau" className={`mx-auto ${className}`} style={{ filter: "drop-shadow(0 10px 8px rgba(0,0,0,0.4))" }}>
      <defs>
        <radialGradient id="skin" cx="35%" cy="30%" r="80%">
          <stop offset="0" stopColor="#fff0e2" />
          <stop offset="0.6" stopColor="#ffd5b8" />
          <stop offset="1" stopColor="#efb08f" />
        </radialGradient>
        <linearGradient id="hair" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3b3046" />
          <stop offset="1" stopColor="#120e18" />
        </linearGradient>
        <radialGradient id="shirtHer" cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor="#ffd3de" />
          <stop offset="1" stopColor="#e5809b" />
        </radialGradient>
        <radialGradient id="shirtHim" cx="35%" cy="25%" r="85%">
          <stop offset="0" stopColor="#cfe4ff" />
          <stop offset="1" stopColor="#6f9ad6" />
        </radialGradient>
      </defs>
      <g className="animate-wiggle" style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }}>
        <Person cx={100} who="her" mood={her} acc={acc} />
      </g>
      <g className="animate-wiggle" style={{ transformBox: "fill-box", transformOrigin: "50% 100%", animationDelay: "0.4s" }}>
        <Person cx={260} who="him" mood={him} acc={acc === "bouquet" ? "none" : acc} />
      </g>
      {/* held hands + floating heart */}
      {!only && <circle cx={180} cy={170} r={9} fill="#ffd5b8" />}
      {!only && <path d="M180 120 c-10 -14 -28 -2 -16 12 l16 15 l16 -15 c12 -14 -6 -26 -16 -12z" fill="#ff6f8f" className="animate-glow" />}
    </svg>
  );
}
