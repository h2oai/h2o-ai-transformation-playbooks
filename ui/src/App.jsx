import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import OverallLanding from "./components/OverallLanding";
import Landing from "./components/Landing";
import ReportViewer from "./components/ReportViewer";
import "./index.css";

export default function App() {
  const [activeCategory, setActiveCategory] = useState(null);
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
        ) : activeCategory ? (
          <Landing
            key={`category-${activeCategory.id}`}
            category={activeCategory}
            onSelect={setActiveReport}
            onBack={() => setActiveCategory(null)}
          />
        ) : (
          <OverallLanding
            key="overall"
            onSelectCategory={setActiveCategory}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
