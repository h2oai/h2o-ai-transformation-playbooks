import { motion } from "framer-motion";
import { categories } from "../data/reports";
import GridBackground from "./GridBackground";
import CategoryIcon from "./CategoryIcon";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.5 },
  },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { type: "spring", stiffness: 70, damping: 16 },
  },
};

export default function OverallLanding({ onSelectCategory }) {
  const totalDepartments = categories.reduce((s, c) => s + c.stats.departments, 0);
  const totalUseCases = categories.reduce((s, c) => s + c.stats.useCases, 0);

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

      {/* Header */}
      <motion.div
        className="relative z-10 flex justify-between items-center shrink-0"
        style={{
          padding: "32px 72px",
          borderBottom: "1px solid rgba(255,208,0,0.22)",
        }}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
      >
        <div className="flex items-center gap-3">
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

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center" style={{ padding: "60px 72px" }}>
        {/* Eyebrow */}
        <motion.div
          className="flex items-center gap-[14px] mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div style={{ width: "36px", height: "1px", background: "#FFD000" }} />
          <span
            style={{
              fontSize: "10px",
              fontWeight: 500,
              letterSpacing: "0.28em",
              textTransform: "uppercase",
              color: "#FFD000",
            }}
          >
            H2O.ai &middot; AI Use Case Playbooks
          </span>
        </motion.div>

        {/* Title */}
        <motion.h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(36px, 5vw, 72px)",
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
          <span style={{ fontStyle: "italic", color: "#FFE040" }}>Playbooks</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          style={{
            fontSize: "15px",
            color: "rgba(255,255,255,0.45)",
            maxWidth: "560px",
            lineHeight: 1.75,
            fontWeight: 300,
            marginBottom: "56px",
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35 }}
        >
          Comprehensive AI, Generative AI, and Agentic AI opportunity landscapes
          across industries. Select a category to explore department-level playbooks.
        </motion.p>

        {/* Category Cards */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-0"
          style={{
            borderTop: "1px solid rgba(255,208,0,0.22)",
            borderBottom: "1px solid rgba(255,208,0,0.22)",
          }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {categories.map((category, i) => (
            <motion.div
              key={category.id}
              variants={item}
              style={{
                borderRight: i < categories.length - 1 ? "1px solid rgba(255,208,0,0.12)" : "none",
              }}
            >
              <CategoryCard category={category} onClick={() => onSelectCategory(category)} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer */}
      <motion.div
        className="relative z-10 flex justify-between items-center shrink-0"
        style={{
          padding: "20px 72px",
          borderTop: "1px solid rgba(255,208,0,0.14)",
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
          Confidential &nbsp;&middot;&nbsp; AI Intelligence Platform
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
          {categories.length} Industries &nbsp;&middot;&nbsp; {totalDepartments} Departments &nbsp;&middot;&nbsp; {totalUseCases.toLocaleString()} Use Cases
        </span>
      </motion.div>
    </motion.div>
  );
}

function CategoryCard({ category, onClick }) {
  return (
    <div
      onClick={onClick}
      className="group relative cursor-pointer overflow-hidden flex flex-col"
      style={{ padding: "40px 32px", minHeight: "280px" }}
      onMouseEnter={(e) => {
        e.currentTarget.style.background = `rgba(${category.accentRgb},0.07)`;
        e.currentTarget.style.transform = "scale(1.02)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.background = "transparent";
        e.currentTarget.style.transform = "scale(1)";
      }}
    >
      <div className="relative z-10 flex flex-col h-full" style={{ transition: "transform 0.3s" }}>
        {/* Icon */}
        <div
          className="w-[48px] h-[48px] rounded-[8px] flex items-center justify-center mb-5"
          style={{
            border: `1px solid rgba(${category.accentRgb},0.3)`,
            background: `rgba(${category.accentRgb},0.08)`,
          }}
        >
          <CategoryIcon name={category.icon} color={category.accent} />
        </div>

        {/* Title */}
        <h2
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "22px",
            fontWeight: 600,
            color: "#ffffff",
            lineHeight: 1.2,
            marginBottom: "10px",
          }}
        >
          {category.title}
        </h2>

        {/* Description */}
        <p
          className="flex-grow"
          style={{
            fontSize: "13px",
            color: "rgba(255,255,255,0.35)",
            lineHeight: 1.7,
            fontWeight: 300,
            marginBottom: "20px",
          }}
        >
          {category.description}
        </p>

        {/* Stats */}
        <div className="flex gap-6 mb-4">
          <div>
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "24px",
                fontWeight: 400,
                color: category.accent,
              }}
            >
              {category.stats.departments}
            </span>
            <span
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginLeft: "8px",
              }}
            >
              Departments
            </span>
          </div>
          <div>
            <span
              style={{
                fontFamily: "'DM Mono', monospace",
                fontSize: "24px",
                fontWeight: 400,
                color: category.accent,
              }}
            >
              {category.stats.useCases}
            </span>
            <span
              style={{
                fontSize: "10px",
                color: "rgba(255,255,255,0.3)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginLeft: "8px",
              }}
            >
              Use Cases
            </span>
          </div>
        </div>

        {/* Explore link */}
        <div
          className="flex items-center gap-2 mt-auto"
          style={{
            fontSize: "10px",
            color: category.accent,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            fontWeight: 500,
          }}
        >
          <span>Explore Playbooks</span>
          <svg
            width="14"
            height="14"
            viewBox="0 0 20 20"
            fill="none"
            className="group-hover:translate-x-1 transition-transform"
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
