import { useState } from "react";
import { motion } from "framer-motion";
import { MENU } from "../../data/mockData";

export default function MenuShowcase() {
  const [cat, setCat] = useState("Antipasti");

  return (
    <motion.section
      id="menu"
      className="pub-section"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5 }}
    >
      <div className="pub-section-head center">
        <span className="pub-kicker">Il nostro menu</span>
        <h2 className="pub-h2">Sapori che raccontano una storia</h2>
        <p className="pub-body-text">Materie prime locali, stagionalità e ricette di famiglia: ecco una selezione dei nostri piatti.</p>
      </div>

      <div className="pub-menu-tabs" style={{ justifyContent: "center" }}>
        {Object.keys(MENU).map((c) => (
          <div key={c} className={`pub-menu-tab${cat === c ? " active" : ""}`} onClick={() => setCat(c)}>
            {c}
          </div>
        ))}
      </div>

      <div className="pub-menu-grid">
        {MENU[cat].map((d, i) => (
          <motion.div
            key={d.id}
            className="pub-dish-card"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: i * 0.05 }}
            whileHover={{ y: -4, boxShadow: "0 16px 32px rgba(60,45,30,0.12)" }}
          >
            <div className="pub-dish-card-top">
              <div className="pub-dish-name">{d.name}</div>
              <div className="pub-dish-price">€ {d.price.toFixed(2)}</div>
            </div>
            <div className="pub-dish-desc">{d.desc}</div>
            {d.out && <div className="pub-dish-out">Non disponibile oggi</div>}
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
