import { motion } from "framer-motion";

export default function GridBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Gold grid lines — matching the HTML cover-grid */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,208,0,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,208,0,0.07) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
        }}
      />

      {/* Top-right gold glow — matching cover-glow */}
      <motion.div
        className="absolute -top-[160px] -right-[160px] w-[640px] h-[640px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.3 }}
        style={{
          background:
            "radial-gradient(circle, rgba(255,208,0,0.14) 0%, transparent 68%)",
        }}
      />

      {/* Bottom-left gold glow — matching cover-glow2 */}
      <motion.div
        className="absolute -bottom-[100px] -left-[100px] w-[480px] h-[480px]"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, delay: 0.6 }}
        style={{
          background:
            "radial-gradient(circle, rgba(255,208,0,0.06) 0%, transparent 68%)",
        }}
      />
    </div>
  );
}
