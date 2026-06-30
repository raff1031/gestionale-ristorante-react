import { motion } from "framer-motion";
import { LayoutGrid, UtensilsCrossed, CalendarClock, Gauge, Globe } from "lucide-react";

const ITEMS = [
  { key: "dashboard", label: "Riepilogo", icon: Gauge },
  { key: "tables", label: "Mappa Tavoli", icon: LayoutGrid },
  { key: "menu", label: "Gestione Menu", icon: UtensilsCrossed },
  { key: "reservations", label: "Prenotazioni", icon: CalendarClock },
];

export default function Sidebar({ active, onNavigate, onExitToPublic }) {
  return (
    <div className="sidebar">
      <div className="brand">
        <div className="brand-mark">SC</div>
        <div>
          <div className="brand-text">Sala&amp;Conto</div>
          <div className="brand-sub">Ristorante Manager</div>
        </div>
      </div>
      <div className="nav">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.key;
          return (
            <div
              key={item.key}
              className={`nav-item${isActive ? " active" : ""}`}
              onClick={() => onNavigate(item.key)}
            >
              {isActive && (
                <motion.div
                  className="nav-pill"
                  layoutId="nav-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <Icon strokeWidth={2.2} />
              <span>{item.label}</span>
            </div>
          );
        })}
        <div className="nav-spacer" />
        <div
          className="nav-item"
          style={{ fontSize: 12.5, opacity: 0.85 }}
          onClick={onExitToPublic}
        >
          <Globe size={17} strokeWidth={2.2} />
          <span>Sito pubblico</span>
        </div>
        <div className="nav-foot">
          <div className="avatar">MR</div>
          <div>
            <div className="nav-foot-name">Marco R.</div>
            <div className="nav-foot-role">Responsabile sala</div>
          </div>
        </div>
      </div>
    </div>
  );
}
