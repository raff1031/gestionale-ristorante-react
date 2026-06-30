import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

function useClock() {
  const [now, setNow] = useState(new Date());
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(id);
  }, []);
  const h = now.getHours();
  const period = h >= 6 && h < 11 ? "Colazione" : h >= 11 && h < 15 ? "Pranzo" : h >= 15 && h < 19 ? "Pomeriggio" : "Cena";
  return `${period} · ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

export default function Topbar({ title, subtitle, onBack, right, showClock }) {
  const clock = useClock();
  return (
    <motion.div
      className="topbar glass"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
        {onBack && (
          <motion.button
            whileHover={{ x: -3 }}
            whileTap={{ scale: 0.94 }}
            className="btn btn-ghost btn-sm"
            onClick={onBack}
          >
            <ArrowLeft size={15} /> Mappa tavoli
          </motion.button>
        )}
        <div>
          <h1>{title}</h1>
          {subtitle && <div className="sub">{subtitle}</div>}
        </div>
      </div>
      <div className="topbar-right">
        {showClock && (
          <div className="clock-chip">
            <motion.span className="clock-dot" animate={{ opacity: [1, 0.4, 1] }} transition={{ duration: 2, repeat: Infinity }} />
            {clock}
          </div>
        )}
        {right}
      </div>
    </motion.div>
  );
}
