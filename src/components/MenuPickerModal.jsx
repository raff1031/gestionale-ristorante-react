import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import { MENU } from "../data/mockData";

export default function MenuPickerModal({ open, onClose, onPick }) {
  const [cat, setCat] = useState("Antipasti");

  if (!open) return null;

  return (
    <motion.div
      className="picker-overlay"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.18 }}
      onClick={onClose}
    >
      <motion.div
        className="picker-modal"
        initial={{ opacity: 0, scale: 0.92, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="picker-head">
          <h3>Aggiungi piatto alla comanda</h3>
          <button className="picker-close" onClick={onClose}><X size={16} /></button>
        </div>
        <div className="picker-cats">
          {Object.keys(MENU).map((c) => (
            <div key={c} className={`room-tab${cat === c ? " active" : ""}`} style={{ background: cat === c ? "var(--accent)" : "var(--surface-alt)", border: "1px solid var(--border)" }} onClick={() => setCat(c)}>
              {c}
            </div>
          ))}
        </div>
        <div className="picker-body">
          <motion.div key={cat} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.18 }}>
            {MENU[cat].map((d) => (
              <motion.div
                key={d.id}
                className={`picker-dish${d.out ? " disabled" : ""}`}
                whileHover={!d.out ? { backgroundColor: "var(--surface-alt)", borderColor: "var(--border)" } : {}}
                whileTap={!d.out ? { scale: 0.98 } : {}}
                onClick={() => !d.out && onPick(d.id)}
              >
                <div>
                  <div className="picker-dish-name">{d.name}</div>
                  <div className="picker-dish-desc">{d.desc}{d.out ? " · Esaurito" : ""}</div>
                </div>
                <div className="picker-dish-price">€ {d.price.toFixed(2)}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </motion.div>
    </motion.div>
  );
}
