import { useState, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import CardIcon from "./CardIcon";

export default function CardSpotlight({ report, onClick, alwaysActive }) {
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
        background: (hovered || alwaysActive) ? "rgba(255,208,0,0.03)" : "transparent",
        transform: hovered ? "scale(1.03)" : "scale(1)",
        transition: "background 0.3s, transform 0.3s ease",
        zIndex: hovered ? 10 : 1,
      }}
    >
      {/* Spotlight gradient following mouse */}
      <motion.div
        className="pointer-events-none absolute inset-0 opacity-0 group-hover:opacity-100"
        style={{
          transition: "opacity 0.5s",
          background: hovered
            ? `radial-gradient(300px circle at ${springX.get()}px ${springY.get()}px, rgba(255,208,0,0.08), transparent 60%)`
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
              border: "1px solid rgba(255,208,0,0.25)",
              background: "rgba(255,208,0,0.05)",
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

        {/* Subtitle */}
        <p
          style={{
            fontSize: "10px",
            color: "rgba(255,255,255,0.3)",
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            fontFamily: "'DM Mono', monospace",
            marginBottom: "14px",
          }}
        >
          {report.subtitle}
        </p>

        {/* Description */}
        <p
          className="flex-grow"
          style={{
            fontSize: "12px",
            color: "rgba(255,255,255,0.35)",
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: "20px",
          }}
        >
          {report.description}
        </p>

        {/* Stats — matching cstat styling */}
        <div
          className="flex gap-0"
          style={{
            borderTop: "1px solid rgba(255,208,0,0.15)",
            paddingTop: "16px",
          }}
        >
          {report.stats.map((stat, i) => (
            <div
              key={stat.label}
              style={{
                paddingRight: i < report.stats.length - 1 ? "16px" : 0,
                marginRight: i < report.stats.length - 1 ? "16px" : 0,
                borderRight:
                  i < report.stats.length - 1
                    ? "1px solid rgba(255,208,0,0.15)"
                    : "none",
              }}
            >
              <div
                style={{
                  fontFamily: "'Syne', sans-serif",
                  fontSize: "20px",
                  fontWeight: 700,
                  color: "#FFD000",
                  lineHeight: 1,
                  marginBottom: "4px",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{
                  fontSize: "8px",
                  color: "rgba(255,255,255,0.3)",
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* View report link */}
        <div
          className={`flex items-center gap-2 mt-4 ${(alwaysActive || hovered) ? "opacity-100" : "opacity-0"}`}
          style={{
            transition: "opacity 0.3s",
            fontSize: "10px",
            color: "#FFD000",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          <span>View Report</span>
          <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
            <path
              d="M4 10h12m0 0l-4-4m4 4l-4 4"
              stroke="#FFD000"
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
