// Placeholder product artwork (replaces the furniture photography from the
// Figma file). Swap any <Art /> for an <img> when real AVYRA photos exist.

const TONES = {
  blush: ["#f8e9e6", "#efd2cd"],
  sage: ["#eaf1ea", "#d2e1d5"],
  sky: ["#e8eefb", "#cfdcf3"],
  sand: ["#f6eddc", "#ead8b9"],
  mist: ["#f1f1f6", "#dcdce9"],
  rose: ["#f5dfe0", "#e8bfc4"],
};

function Bottle({ x = 0, y = 0, s = 1, fill = "#054c73", cap = "#03344f" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-14" y="-150" width="28" height="30" rx="5" fill={cap} />
      <rect x="-9" y="-122" width="18" height="14" fill={cap} opacity=".85" />
      <rect x="-42" y="-110" width="84" height="170" rx="22" fill={fill} />
      <rect x="-30" y="-70" width="60" height="64" rx="8" fill="#fff" opacity=".88" />
      <rect x="-20" y="-58" width="40" height="5" rx="2.5" fill={fill} opacity=".7" />
      <rect x="-20" y="-46" width="28" height="4" rx="2" fill={fill} opacity=".35" />
    </g>
  );
}

function Jar({ x = 0, y = 0, s = 1, fill = "#fff", lid = "#054c73" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x="-70" y="-64" width="140" height="34" rx="8" fill={lid} />
      <rect x="-64" y="-32" width="128" height="86" rx="18" fill={fill} />
      <rect x="-30" y="-6" width="60" height="5" rx="2.5" fill={lid} opacity=".6" />
      <rect x="-20" y="8" width="40" height="4" rx="2" fill={lid} opacity=".3" />
    </g>
  );
}

function Dropper({ x = 0, y = 0, s = 1, fill = "#054c73" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="0" cy="-168" rx="14" ry="26" fill="#03344f" />
      <rect x="-20" y="-146" width="40" height="22" rx="4" fill="#03344f" />
      <rect x="-40" y="-124" width="80" height="150" rx="16" fill={fill} opacity=".92" />
      <rect x="-28" y="-90" width="56" height="50" rx="6" fill="#fff" opacity=".85" />
    </g>
  );
}

function Tube({ x = 0, y = 0, s = 1, fill = "#054c73" }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M-46 -120 H46 L38 80 H-38 Z" fill={fill} />
      <rect x="-38" y="80" width="76" height="22" rx="4" fill="#03344f" />
      <rect x="-34" y="-146" width="68" height="28" rx="6" fill="#03344f" />
      <rect x="-24" y="-60" width="48" height="60" rx="6" fill="#fff" opacity=".85" />
    </g>
  );
}

function Leaf({ x = 0, y = 0, s = 1, r = 0, fill = "#8fb59a" }) {
  return (
    <path
      transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}
      d="M0 0 C 40 -40 40 -120 0 -160 C -40 -120 -40 -40 0 0 Z"
      fill={fill}
      opacity=".75"
    />
  );
}

function Scene({ variant }) {
  switch (variant) {
    case "hero":
      return (
        <>
          <circle cx="170" cy="260" r="190" fill="#fff" opacity=".45" />
          <rect x="60" y="330" width="560" height="14" rx="7" fill="#fff" opacity=".6" />
          <Leaf x="110" y="330" s="1.3" r="-18" />
          <Leaf x="150" y="330" s="1.0" r="14" fill="#a9c9b1" />
          <Bottle x="260" y="330" s="1.25" />
          <Jar x="420" y="330" s="1.1" />
          <Dropper x="540" y="330" s="0.95" fill="#6b8fa8" />
        </>
      );
    case "serum":
      return (
        <>
          <circle cx="200" cy="230" r="150" fill="#fff" opacity=".5" />
          <Dropper x="200" y="390" s="1.7" />
          <Leaf x="70" y="430" s="1" r="-24" />
        </>
      );
    case "cream":
      return (
        <>
          <circle cx="200" cy="230" r="140" fill="#fff" opacity=".5" />
          <Jar x="140" y="400" s="1.3" />
          <Jar x="270" y="420" s="0.9" lid="#6b8fa8" />
          <Leaf x="330" y="440" s="0.9" r="20" />
        </>
      );
    case "tube":
      return (
        <>
          <circle cx="200" cy="230" r="140" fill="#fff" opacity=".5" />
          <Tube x="150" y="330" s="1.2" />
          <Tube x="260" y="350" s="0.95" fill="#6b8fa8" />
        </>
      );
    case "bath":
      return (
        <>
          <rect x="40" y="380" width="320" height="16" rx="8" fill="#fff" opacity=".6" />
          <Bottle x="150" y="380" s="1.5" fill="#6b8fa8" />
          <Jar x="280" y="380" s="1" />
          <Leaf x="340" y="380" s="1.2" r="16" />
        </>
      );
    case "ritual":
      return (
        <>
          <circle cx="200" cy="250" r="160" fill="#fff" opacity=".5" />
          <Bottle x="120" y="400" s="1.3" />
          <Dropper x="215" y="410" s="1.1" fill="#6b8fa8" />
          <Jar x="300" y="420" s="0.8" />
        </>
      );
    case "portrait":
      return (
        <>
          <path d="M60 520 C 70 380 140 340 200 340 C 260 340 330 380 340 520 Z" fill="#054c73" opacity=".9" />
          <path d="M150 340 C 150 300 160 290 200 290 C 240 290 250 300 250 340 Z" fill="#e7b9a3" />
          <ellipse cx="200" cy="230" rx="62" ry="78" fill="#efc7b3" />
          <path d="M110 215 C 110 130 160 100 200 100 C 250 100 292 140 290 215 C 270 180 240 160 200 160 C 160 160 130 180 110 215 Z" fill="#6a4a3c" />
          <ellipse cx="200" cy="118" rx="140" ry="22" fill="#d9a066" />
          <path d="M130 118 C 135 60 265 60 270 118 Z" fill="#e3b176" />
          <circle cx="178" cy="238" r="5" fill="#3a2a24" />
          <circle cx="224" cy="238" r="5" fill="#3a2a24" />
          <path d="M184 278 Q 200 290 216 278" stroke="#b5655c" strokeWidth="5" fill="none" strokeLinecap="round" />
        </>
      );
    case "pay":
      return (
        <>
          <rect x="110" y="150" width="180" height="300" rx="28" fill="#054c73" />
          <rect x="122" y="170" width="156" height="260" rx="16" fill="#fff" />
          <rect x="140" y="200" width="120" height="70" rx="10" fill="#dfe9f4" />
          <rect x="140" y="290" width="90" height="8" rx="4" fill="#054c73" opacity=".5" />
          <rect x="140" y="310" width="120" height="8" rx="4" fill="#054c73" opacity=".25" />
          <rect x="140" y="370" width="120" height="36" rx="18" fill="#054c73" />
        </>
      );
    case "box":
      return (
        <>
          <path d="M70 230 L200 170 L330 230 L330 380 L200 440 L70 380 Z" fill="#d9a066" />
          <path d="M70 230 L200 290 L330 230" fill="none" stroke="#b9854f" strokeWidth="6" />
          <path d="M200 290 V440" stroke="#b9854f" strokeWidth="6" />
          <path d="M150 200 L280 262" stroke="#f6eddc" strokeWidth="14" />
        </>
      );
    case "shelf":
      return (
        <>
          <rect x="60" y="400" width="280" height="14" rx="7" fill="#fff" opacity=".7" />
          <Bottle x="130" y="400" s="1.1" />
          <Jar x="240" y="400" s="0.95" />
          <Tube x="315" y="380" s="0.55" fill="#6b8fa8" />
          <Leaf x="70" y="400" s="0.9" r="-20" />
        </>
      );
    case "insta1":
      return (
        <>
          <Bottle x="100" y="170" s="0.75" />
          <Leaf x="40" y="180" s="0.5" r="-20" />
        </>
      );
    case "insta2":
      return <Jar x="100" y="130" s="0.95" />;
    case "insta3":
      return <Dropper x="100" y="170" s="0.8" fill="#6b8fa8" />;
    case "insta4":
      return <Tube x="100" y="130" s="0.75" />;
    default:
      return null;
  }
}

export default function Art({ variant, tone = "blush", className = "", label }) {
  const [a, b] = TONES[tone] || TONES.blush;
  const id = `g-${variant}-${tone}`;
  const small = variant.startsWith("insta");
  const viewBox = variant === "hero" ? "0 0 700 450" : small ? "0 0 200 200" : "0 0 400 500";
  return (
    <svg
      className={`art ${className}`}
      viewBox={viewBox}
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label || "AVYRA Beauty product illustration"}
    >
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={a} />
          <stop offset="1" stopColor={b} />
        </linearGradient>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
      <Scene variant={variant} />
    </svg>
  );
}
