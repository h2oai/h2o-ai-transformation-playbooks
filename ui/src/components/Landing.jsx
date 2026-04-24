import { motion } from "framer-motion";
import CardSpotlight from "./CardSpotlight";
import GridBackground from "./GridBackground";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.4 },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 80, damping: 16 },
  },
};

export default function Landing({ category, onSelect, onBack }) {
  const reports = category.reports;
  const topRow = reports.length <= 6 ? reports : reports.slice(0, 6);
  const bottomRow = reports.length > 6 ? reports.slice(6) : [];
  const totalUseCases = reports.reduce(
    (s, r) => s + parseInt(r.stats[0]?.value || "0", 10),
    0
  );

  const topColClass =
    topRow.length >= 6
      ? "xl:grid-cols-6"
      : topRow.length >= 4
        ? "xl:grid-cols-4"
        : "xl:grid-cols-3";

  const bottomColClass =
    bottomRow.length === 5
      ? "xl:grid-cols-5"
      : bottomRow.length === 4
        ? "xl:grid-cols-4"
        : "xl:grid-cols-3";

  return (
    <motion.div
      className="w-full min-h-screen flex flex-col relative"
      style={{ background: "#111111" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GridBackground />

      {/* Header bar */}
      <motion.div
        className="relative z-10 flex justify-between items-center shrink-0"
        style={{
          padding: "32px 72px",
          borderBottom: `1px solid rgba(${category.accentRgb},0.22)`,
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600.28 600.28" width="34" height="34" style={{ borderRadius: "5px" }}>
            <defs><style>{`.cls-1{fill:#54585a;stroke-width:0}.cls-2{fill:#161616;stroke-width:0}.cls-3{fill:#ffe600;stroke-width:0}`}</style></defs>
            <rect className="cls-3" width="600.28" height="600.28" rx="23.24" ry="23.24"/>
            <path className="cls-2" d="m174.33 246.06v92.78h-21.47v-38.04h-42.15v38.04h-21.47v-92.78h21.47v36.58h42.15v-36.58h21.47Z"/>
            <path className="cls-2" d="m259.81 321.34v17.5h-70.11v-13.92l35.79-33.8c8.22-7.82 9.67-12.59 9.67-17.1 0-7.29-5.04-11.53-14.84-11.53-7.95 0-14.71 3.05-19.22 9.28l-15.64-10.07c7.16-10.47 20.15-17.23 36.85-17.23 20.68 0 34.46 10.6 34.46 27.44 0 9.01-2.52 17.23-15.51 29.29l-21.34 20.15h39.89Z"/>
            <path className="cls-2" d="m268.69 292.45c0-27.57 21.47-47.98 50.76-47.98s50.76 20.28 50.76 47.98-21.6 47.98-50.76 47.98-50.76-20.41-50.76-47.98Zm79.79 0c0-17.63-12.46-29.69-29.03-29.69s-29.03 12.06-29.03 29.69 12.46 29.69 29.03 29.69 29.03-12.06 29.03-29.69Z"/>
            <path className="cls-1" d="m377.23 326.91c0-7.69 5.7-12.72 12.86-12.72s12.86 5.04 12.86 12.72-5.7 12.99-12.86 12.99-12.86-5.43-12.86-12.99Z"/>
            <path className="cls-1" d="m481.4 298.15v40.69h-19.35v-8.88c-3.84 6.49-11.27 9.94-21.74 9.94-16.7 0-26.64-9.28-26.64-21.6s8.88-21.34 30.62-21.34h16.43c0-8.88-5.3-14.05-16.43-14.05-7.55 0-15.37 2.52-20.54 6.63l-7.42-14.45c7.82-5.57 19.35-8.61 30.75-8.61 21.74 0 34.33 10.07 34.33 31.68Zm-20.68 18.16v-7.29h-14.18c-9.67 0-12.72 3.58-12.72 8.35 0 5.17 4.37 8.61 11.66 8.61 6.89 0 12.86-3.18 15.24-9.67Z"/>
            <path className="cls-1" d="m497.56 246.06c0-6.49 5.17-11.53 12.86-11.53s12.86 4.77 12.86 11.13c0 6.89-5.17 11.93-12.86 11.93s-12.86-5.04-12.86-11.53Zm2.52 21.47h20.68v71.31h-20.68v-71.31Z"/>
          </svg>
          {onBack && (
            <>
              <div style={{ width: "1px", height: "20px", background: `rgba(${category.accentRgb},0.2)` }} />
              <button
                onClick={onBack}
                className="flex items-center gap-2 group cursor-pointer"
                style={{
                  fontSize: "10px",
                  fontWeight: 500,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "rgba(255,255,255,0.3)",
                  background: "none",
                  border: "none",
                  fontFamily: "'Inter', sans-serif",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = category.accent)}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.3)")}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="group-hover:-translate-x-0.5 transition-transform"
                >
                  <path
                    d="M10 12L6 8l4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                All Playbooks
              </button>
            </>
          )}
        </div>
        <span
          style={{
            fontSize: "11px",
            color: "rgba(255,255,255,0.28)",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
          }}
        >
          Executive Intelligence Suite
        </span>
      </motion.div>

      {/* Main content area */}
      <div className="relative z-10 flex-1 flex flex-col justify-center" style={{ padding: "40px 72px" }}>
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-[14px] mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div style={{ width: "36px", height: "1px", background: category.accent }} />
          <span
            style={{
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: category.accent,
            }}
          >
            {category.subtitle}
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(36px, 5vw, 64px)",
            fontWeight: 300,
            color: "#ffffff",
            lineHeight: 1.0,
            letterSpacing: "-0.015em",
            marginBottom: "20px",
          }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25 }}
        >
          AI Transformation
          <br />
          <span style={{ fontStyle: "italic", color: category.accent }}>
            For {category.title}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          style={{
            fontSize: "15px",
            color: "rgba(255,255,255,0.45)",
            maxWidth: "520px",
            lineHeight: 1.75,
            fontWeight: 300,
            marginBottom: "40px",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          {category.description}{" "}
          Select a department to explore the full report.
        </motion.p>

        {/* Top row cards */}
        <motion.div
          className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${topColClass} gap-0`}
          style={{
            borderTop: `1px solid rgba(${category.accentRgb},0.22)`,
            borderBottom: `1px solid rgba(${category.accentRgb},0.22)`,
          }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {topRow.map((report, i) => (
            <motion.div
              key={report.id}
              variants={item}
              style={{
                borderRight:
                  i < topRow.length - 1
                    ? `1px solid rgba(${category.accentRgb},0.12)`
                    : "none",
              }}
            >
              <CardSpotlight
                report={report}
                onClick={() => onSelect(report)}
                alwaysActive={i % 2 === 0}
                accentRgb={category.accentRgb}
              />
            </motion.div>
          ))}
        </motion.div>

        {bottomRow.length > 0 && (
          <motion.div
            className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${bottomColClass} gap-0`}
            style={{ background: "rgba(255,255,255,0.02)" }}
            variants={container}
            initial="hidden"
            animate="show"
          >
            {bottomRow.map((report, i) => (
              <motion.div
                key={report.id}
                variants={item}
                style={{
                  borderRight:
                    i < bottomRow.length - 1
                      ? `1px solid rgba(${category.accentRgb},0.12)`
                      : "none",
                }}
              >
                <CardSpotlight
                  report={report}
                  onClick={() => onSelect(report)}
                  alwaysActive={i % 2 === 0}
                  accentRgb={category.accentRgb}
                />
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Footer */}
      <motion.div
        className="relative z-10 flex justify-between items-center shrink-0"
        style={{
          padding: "20px 72px",
          borderTop: `1px solid rgba(${category.accentRgb},0.14)`,
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.5 }}
      >
        <span
          style={{
            fontSize: "10px",
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
          }}
        >
          Confidential &nbsp;&middot;&nbsp; {category.title} AI Intelligence Platform
        </span>
        <span
          style={{
            fontSize: "10px",
            color: "rgba(255,255,255,0.18)",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontFamily: "'DM Mono', monospace",
          }}
        >
          {reports.length} Departments &nbsp;&middot;&nbsp; {totalUseCases} Use Cases &nbsp;&middot;&nbsp; 3 AI Paradigms
        </span>
      </motion.div>
    </motion.div>
  );
}
