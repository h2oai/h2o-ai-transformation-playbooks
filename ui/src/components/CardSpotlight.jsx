import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import CardIcon from "./CardIcon";

export default function CardSpotlight({ report, onClick, alwaysActive, accentRgb = "255, 208, 0" }) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 300, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 300, damping: 30 });

  function handleMouseMove(e) {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  }

  const bg = hovered
    ? `rgba(${accentRgb},0.07)`
    : alwaysActive
      ? `rgba(${accentRgb},0.03)`
      : "transparent";

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden flex flex-col h-full"
      style={{
        padding: "32px 28px",
        background: bg,
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "background 0.3s, transform 0.3s ease",
        zIndex: hovered ? 10 : 1,
      }}
    >
      {/* Spotlight gradient following mouse — only on actual hover */}
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: hovered ? 1 : 0,
          transition: "opacity 0.5s",
          background: hovered
            ? `radial-gradient(300px circle at ${springX.get()}px ${springY.get()}px, rgba(${accentRgb},0.10), transparent 60%)`
            : "none",
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col h-full">
        {/* Icon + Title */}
        <div className="flex items-center gap-3 mb-2">
          <div
            className="w-[34px] h-[34px] rounded-[5px] flex items-center justify-center shrink-0"
            style={{
              border: `1px solid rgba(${accentRgb},0.25)`,
              background: `rgba(${accentRgb},0.05)`,
            }}
          >
            <CardIcon name={report.icon} color="#FFD000" />
          </div>
          <h3
            style={{
              fontFamily: "'Syne', sans-serif",
              fontSize: "16px",
              fontWeight: 500,
              color: "#ffffff",
              lineHeight: 1.3,
            }}
          >
            {report.title}
          </h3>
        </div>

        {/* Description */}
        <p
          className="flex-grow"
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.35)",
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: "14px",
          }}
        >
          {report.description}
        </p>

        {/* View report link — always visible */}
        <div
          className="flex items-center gap-2 mt-auto"
          style={{
            fontSize: "10px",
            color: hovered ? "#FFE040" : "#FFD000",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 500,
            transition: "color 0.3s",
          }}
        >
          <span>View Report</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            style={{
              transform: hovered ? "translateX(4px)" : "translateX(0)",
              transition: "transform 0.3s ease",
            }}
          >
            <path
              d="M4 10h12m0 0l-4-4m4 4l-4 4"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
