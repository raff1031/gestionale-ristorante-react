import { motion } from "framer-motion";
import { Pencil, AlertTriangle } from "lucide-react";

export default function MenuView({ menu, onToggleAvailability, onEditDish }) {
  return (
    <div>
      {Object.entries(menu).map(([cat, dishes], catIdx) => (
        <motion.div
          className="cat-section"
          key={cat}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, delay: catIdx * 0.05 }}
        >
          <div className="cat-title">
            {cat} <span className="cat-count">({dishes.length})</span>
          </div>
          <div className="dish-grid">
            {dishes.map((d, i) => (
              <motion.div
                key={d.id}
                className={`dish-card${d.out ? " out" : ""}`}
                style={{ opacity: d.out ? 0.6 : 1 }}
                initial={{ opacity: 0, scale: 0.94 }}
                whileInView={{ opacity: d.out ? 0.6 : 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.04 }}
                whileHover={{ y: -3, boxShadow: "0 14px 30px rgba(60,45,30,0.13)" }}
              >
                <div className="dish-card-top">
                  <div className="dish-name">{d.name}</div>
                  <div className="dish-price">€ {d.price.toFixed(2)}</div>
                </div>
                <div className="dish-desc">{d.desc}</div>
                <div className="dish-tags">
                  <span className="tag"><AlertTriangle size={10} style={{ marginRight: 4, verticalAlign: -1 }} />{d.allergeni}</span>
                </div>
                <div className="dish-card-foot">
                  <div className="avail-toggle" onClick={() => onToggleAvailability(d.id)}>
                    <div className="switch" style={{ background: d.out ? "var(--border)" : "var(--green)", justifyContent: d.out ? "flex-start" : "flex-end" }}>
                      <motion.div className="switch-knob" layout transition={{ type: "spring", stiffness: 500, damping: 32 }} />
                    </div>
                    <span>{d.out ? "Esaurito" : "Disponibile"}</span>
                  </div>
                  <button className="dish-edit-btn" onClick={() => onEditDish(d)}>
                    <Pencil size={12} /> Modifica
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      ))}
    </div>
  );
}
