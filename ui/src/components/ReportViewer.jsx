import { motion } from "framer-motion";

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

export default function ReportViewer({ report, onBack }) {
  return (
    <motion.div
      className="w-full flex flex-col"
      style={{ background: "#111111", height: "100vh" }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
    >
      {/* Top bar */}
      <div
        className="flex items-center gap-4 shrink-0"
        style={{
          padding: "0 48px",
          height: "56px",
          background: "rgba(17,17,17,0.96)",
          backdropFilter: "blur(16px)",
          borderBottom: "1px solid rgba(255,208,0,0.14)",
        }}
      >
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
          onMouseEnter={(e) => (e.currentTarget.style.color = "#FFD000")}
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
          Back
        </button>

        <div style={{ width: "1px", height: "20px", background: "rgba(255,208,0,0.15)" }} />

        <div className="flex items-center gap-2 flex-1">
          <div style={{ width: "6px", height: "6px", borderRadius: "2px", background: "#FFD000" }} />
          <span
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.7)",
              letterSpacing: "0.14em",
              textTransform: "uppercase",
            }}
          >
            {report.title}
          </span>
        </div>

        {report.pdfFile && (
          <a
            href={base + report.pdfFile}
            download
            className="flex items-center gap-2"
            style={{
              padding: "6px 16px",
              borderRadius: "4px",
              fontSize: "9px",
              fontWeight: 600,
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              background: "#FFD000",
              color: "#111111",
              textDecoration: "none",
              fontFamily: "'Inter', sans-serif",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#FFE040")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#FFD000")}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            Download PDF
          </a>
        )}
      </div>

      <iframe
        src={base + report.htmlFile}
        title={report.title}
        className="flex-1 w-full border-0 bg-white"
      />
    </motion.div>
  );
}
