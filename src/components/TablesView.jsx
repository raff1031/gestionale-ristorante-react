import { useState } from "react";
import { motion } from "framer-motion";
import { Users, Clock3 } from "lucide-react";
import { computeTotal } from "../utils";

const STATUS_LABEL = { libero: "Libero", occupato: "Occupato", pulire: "Da pulire", prenotato: "Prenotato" };
const ROOMS = [
  { key: "all", label: "Tutta la sala" },
  { key: "interno", label: "Interno" },
  { key: "dehor", label: "Dehor" },
];

export default function TablesView({ tables, onOpenTable }) {
  const [room, setRoom] = useState("all");
  const filtered = tables.filter((t) => room === "all" || t.room === room);

  return (
    <div>
      <div className="legend">
        <div className="legend-item"><span className="legend-dot" style={{ background: "var(--green)" }} />Libero</div>
        <div className="legend-item"><span className="legend-dot" style={{ background: "var(--red)" }} />Occupato</div>
        <div className="legend-item"><span className="legend-dot" style={{ background: "var(--yellow)" }} />Da pulire</div>
        <div className="legend-item"><span className="legend-dot" style={{ background: "var(--blue)" }} />Prenotato</div>
      </div>

      <div className="room-tabs-track">
        {ROOMS.map((r) => (
          <div key={r.key} className={`room-tab${room === r.key ? " active" : ""}`} onClick={() => setRoom(r.key)}>
            {room === r.key && (
              <motion.div className="room-tab-bg" layoutId="room-tab-bg" transition={{ type: "spring", stiffness: 400, damping: 32 }} />
            )}
            <span style={{ position: "relative", zIndex: 1 }}>{r.label}</span>
          </div>
        ))}
      </div>

      <motion.div className="tables-grid" layout style={{ marginTop: 24 }}>
        {filtered.map((t, i) => {
          const { total } = computeTotal(t);
          return (
            <motion.div
              key={t.id}
              layout
              initial={{ opacity: 0, scale: 0.85, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ type: "spring", stiffness: 340, damping: 26, delay: i * 0.025 }}
              whileHover={{ y: -6, boxShadow: "0 18px 36px rgba(60,45,30,0.18)", scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              className={`table-card ${t.status}`}
              onClick={() => onOpenTable(t.id)}
            >
              <div className="table-card-top">
                <div className="table-num">T{t.id}</div>
                <div className="table-status-badge">
                  {t.status === "occupato" && (
                    <motion.span
                      className="pulse-dot"
                      animate={{ opacity: [1, 0.3, 1] }}
                      transition={{ duration: 1.6, repeat: Infinity }}
                    />
                  )}
                  {STATUS_LABEL[t.status]}
                </div>
              </div>
              <div className="table-meta">
                <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                  <Users size={13} /> <b>{t.covers}</b> coperti
                </div>
                {t.status === "prenotato" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock3 size={13} /> Ore <b>{t.prenotato.split(" — ")[0]}</b>
                  </div>
                )}
                {t.status === "occupato" && (
                  <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
                    <Clock3 size={13} /> Aperto <b>{t.opened}</b>
                  </div>
                )}
                {t.status === "pulire" && <div>Da preparare</div>}
                {t.status === "libero" && <div>Pronto all'uso</div>}
              </div>
              {t.status === "occupato" && <div className="table-amount">€ {total.toFixed(2)}</div>}
            </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
