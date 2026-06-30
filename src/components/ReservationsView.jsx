import { useState } from "react";
import { motion } from "framer-motion";
import { Pencil, Trash2, Users, Phone, CheckCircle2, Clock } from "lucide-react";

const DAYS = [
  { key: 29, label: "DOM 29" },
  { key: 30, label: "LUN 30" },
  { key: 1, label: "MAR 1" },
  { key: 2, label: "MER 2" },
  { key: 3, label: "GIO 3" },
  { key: 4, label: "VEN 4" },
  { key: 5, label: "SAB 5" },
];

export default function ReservationsView({ reservations, onDelete, onEdit, onChangeDay }) {
  const [day, setDay] = useState(30);
  const sorted = [...reservations].sort((a, b) => a.time.localeCompare(b.time));
  const total = reservations.length;
  const conf = reservations.filter((r) => r.status === "confermata").length;
  const wait = total - conf;
  const covers = reservations.reduce((s, r) => s + r.people, 0);
  const lunch = reservations.filter((r) => r.time < "16:00").reduce((s, r) => s + r.people, 0);
  const dinner = covers - lunch;

  return (
    <div className="resv-layout">
      <div>
        <div className="day-pill-row">
          {DAYS.map((d) => (
            <motion.div
              key={d.key}
              className={`day-pill${day === d.key ? " active" : ""}`}
              whileTap={{ scale: 0.93 }}
              onClick={() => { setDay(d.key); onChangeDay?.(d.key); }}
            >
              {d.label}
            </motion.div>
          ))}
        </div>
        <div className="resv-list">
          {sorted.map((r, i) => (
            <motion.div
              key={r.id}
              layout
              className="resv-row"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ type: "spring", stiffness: 320, damping: 28, delay: i * 0.03 }}
              whileHover={{ x: 4 }}
            >
              <div className="resv-time">{r.time}</div>
              <div className="resv-info">
                <div className="resv-name">{r.name}</div>
                <div className="resv-meta">
                  <span><Users size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{r.people} persone</span>
                  <span><Phone size={12} style={{ verticalAlign: -2, marginRight: 4 }} />{r.phone}</span>
                </div>
              </div>
              <div className={`resv-status ${r.status}`}>
                {r.status === "confermata" ? <CheckCircle2 size={12} /> : <Clock size={12} />}
                {r.status === "confermata" ? "Confermata" : "In attesa"}
              </div>
              <div className="resv-actions">
                <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="icon-btn" onClick={() => onEdit(r)}>
                  <Pencil size={14} />
                </motion.button>
                <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }} className="icon-btn" onClick={() => onDelete(r.id)}>
                  <Trash2 size={14} />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div>
        <motion.div className="mini-stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
          <div className="mini-stat-title">Riepilogo giornata</div>
          <div className="mini-stat-row"><span>Prenotazioni totali</span><b>{total}</b></div>
          <div className="mini-stat-row"><span>Confermate</span><b>{conf}</b></div>
          <div className="mini-stat-row"><span>In attesa</span><b>{wait}</b></div>
          <div className="mini-stat-row"><span>Coperti previsti</span><b>{covers}</b></div>
        </motion.div>
        <motion.div className="mini-stat-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.18 }}>
          <div className="mini-stat-title">Fasce orarie</div>
          <div className="mini-stat-row"><span>Pranzo (12–14:30)</span><b>{lunch} coperti</b></div>
          <div className="mini-stat-row"><span>Cena (19–22:30)</span><b>{dinner} coperti</b></div>
        </motion.div>
      </div>
    </div>
  );
}
