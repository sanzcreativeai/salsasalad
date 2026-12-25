"use client";

import Image from "next/image";

/**
 * The brand seal — the logo set inside a gold ring of circular type.
 * Rotation is slow by default and picks up with scroll velocity (handled in
 * Motion.tsx via [data-seal]). Static under prefers-reduced-motion.
 */
export default function Seal({
  size = 150,
  text = "SALSA SALAD · FRESH · BOLD · HEALING · CHENNAI 2024 · ",
  light = false,
  className = "",
}: {
  size?: number;
  text?: string;
  light?: boolean;
  className?: string;
}) {
  const ring = light ? "#D9C17A" : "#7A6322";
  const id = `seal-${text.length}-${light ? "l" : "d"}`;

  return (
    <div
      className={`relative grid place-items-center ${className}`}
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <svg
        data-seal
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full"
        style={{ transformOrigin: "50% 50%" }}
      >
        <defs>
          <path id={id} d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" fill="none" />
        </defs>
        <circle cx="100" cy="100" r="95" fill="none" stroke={ring} strokeOpacity="0.45" strokeWidth="0.8" />
        <circle cx="100" cy="100" r="60" fill="none" stroke={ring} strokeOpacity="0.3" strokeWidth="0.8" />
        <text
          fill={ring}
          style={{
            fontFamily: "var(--font-sans)",
            fontSize: "11.8px",
            fontWeight: 600,
            letterSpacing: "2.1px",
          }}
        >
          <textPath href={`#${id}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>

      <span
        className="relative block overflow-hidden rounded-[22%]"
        style={{ width: size * 0.5, height: size * 0.5 }}
      >
        <Image src="/images/logo-320.webp" alt="" fill sizes="120px" className="object-cover" />
      </span>
    </div>
  );
}
