import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Landing from "./components/Landing";
import ReportViewer from "./components/ReportViewer";
import "./index.css";

export default function App() {
  const [activeReport, setActiveReport] = useState(null);

  return (
    <div className="w-full h-full relative">
      <AnimatePresence mode="wait">
        {activeReport ? (
          <ReportViewer
            key="viewer"
            report={activeReport}
            onBack={() => setActiveReport(null)}
          />
        ) : (
          <Landing key="landing" onSelect={setActiveReport} />
        )}
      </AnimatePresence>
    </div>
  );
}
