import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
  size?: "sm" | "md" | "lg";
};

const sizes = {
  sm: { icon: 28, text: "text-base" },
  md: { icon: 36, text: "text-lg" },
  lg: { icon: 48, text: "text-2xl" },
};

export function Logo({ className, showWordmark = true, size = "md" }: LogoProps) {
  const s = sizes[size];
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width={s.icon}
        height={s.icon}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
        className="shrink-0"
      >
        {/* Soft sun glow */}
        <circle cx="32" cy="32" r="30" fill="url(#scGlow)" opacity="0.35" />
        {/* Sun disc */}
        <circle cx="32" cy="32" r="18" fill="url(#scSun)" />
        {/* Sun rays */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
          const rad = (deg * Math.PI) / 180;
          const x1 = 32 + Math.cos(rad) * 20;
          const y1 = 32 + Math.sin(rad) * 20;
          const x2 = 32 + Math.cos(rad) * 27;
          const y2 = 32 + Math.sin(rad) * 27;
          return (
            <line
              key={deg}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke="#F59E0B"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          );
        })}
        {/* Crossed fork (left-up to right-down) */}
        <g transform="translate(32 32) rotate(-35) translate(-32 -32)">
          <path
            d="M28 18v6M32 18v6M36 18v6M28 24h8M32 24v20"
            stroke="#fff"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
        {/* Crossed spoon (left-down to right-up) */}
        <g transform="translate(32 32) rotate(35) translate(-32 -32)">
          <ellipse cx="32" cy="22" rx="5" ry="6.5" stroke="#fff" strokeWidth="2.2" fill="none" />
          <path d="M32 28.5V44" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <defs>
          <linearGradient id="scSun" x1="14" y1="14" x2="50" y2="50">
            <stop stopColor="#FBBF24" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
          <radialGradient id="scGlow" cx="0.5" cy="0.5" r="0.5">
            <stop stopColor="#FDBA74" />
            <stop offset="1" stopColor="#FDBA74" stopOpacity="0" />
          </radialGradient>
        </defs>
      </svg>
      {showWordmark && (
        <span className={cn("font-display font-extrabold tracking-tight text-foreground", s.text)}>
          Sun<span className="text-primary">Chop</span>
        </span>
      )}
    </span>
  );
}
