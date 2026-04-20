import { motion } from "framer-motion";
import { reports } from "../data/reports";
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

export default function Landing({ onSelect }) {
  return (
    <motion.div
      className="w-full h-full flex flex-col relative overflow-hidden"
      style={{ background: "#111111" }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4 }}
    >
      <GridBackground />

      {/* Header bar — matches cover-header */}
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
          <div
            className="w-[34px] h-[34px] rounded-[5px] flex items-center justify-center"
            style={{ border: "1px solid #FFD000" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#FFD000" strokeWidth="1.5">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <span
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "#FFD000",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
            }}
          >
            H2O.ai
          </span>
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
      <div className="relative z-10 flex-1 flex flex-col justify-center overflow-hidden" style={{ padding: "40px 72px" }}>
        {/* Eyebrow — matches cover-eyebrow */}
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
            Artificial Intelligence for Banking
          </span>
        </motion.div>

        {/* Title — matches cover-h1 */}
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
          <span style={{ fontStyle: "italic", color: "#FFE040" }}>Executive Briefings</span>
        </motion.h1>

        {/* Subtitle — matches cover-sub */}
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
          Comprehensive AI, Generative AI, and Agentic AI opportunity landscapes
          across banking verticals. Select a domain to explore the full report.
        </motion.p>

        {/* Cards Grid */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-0 overflow-y-auto max-h-[60vh]"
          style={{ borderTop: "1px solid rgba(255,208,0,0.22)" }}
          variants={container}
          initial="hidden"
          animate="show"
        >
          {reports.map((report, i) => (
            <motion.div
              key={report.id}
              variants={item}
              style={{
                borderRight:
                  i < reports.length - 1
                    ? "1px solid rgba(255,208,0,0.12)"
                    : "none",
              }}
            >
              <CardSpotlight report={report} onClick={() => onSelect(report)} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Footer — matches cover-footer */}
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
          Confidential &nbsp;·&nbsp; Banking AI Intelligence Platform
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
          10 Verticals &nbsp;·&nbsp; 500+ Use Cases &nbsp;·&nbsp; 3 AI Paradigms
        </span>
      </motion.div>
    </motion.div>
  );
}
