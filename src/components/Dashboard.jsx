import { motion } from "framer-motion";
import { AreaChart, Area, ResponsiveContainer, XAxis, Tooltip, BarChart, Bar, YAxis } from "recharts";
import { TrendingUp, Users, Euro, Clock3, Soup, Armchair } from "lucide-react";
import AnimatedNumber from "./AnimatedNumber";
import { WEEKLY_REVENUE, HOURLY_FLOW, TOP_DISHES } from "../data/mockData";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};
const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 28 } },
};

export default function Dashboard({ tables, reservations }) {
  const occupati = tables.filter((t) => t.status === "occupato").length;
  const liberi = tables.filter((t) => t.status === "libero").length;
  const pulire = tables.filter((t) => t.status === "pulire").length;
  const prenotati = tables.filter((t) => t.status === "prenotato").length;
  const incassoOggi = WEEKLY_REVENUE[WEEKLY_REVENUE.length - 2].incasso;
  const copertiOggi = reservations.reduce((s, r) => s + r.people, 0) + occupati * 3;

  const kpis = [
    { label: "Incasso di oggi", value: incassoOggi, prefix: "€ ", icon: Euro, delta: "+12,4%", up: true, color: "var(--green)", bg: "var(--green-bg)" },
    { label: "Coperti serviti", value: copertiOggi, icon: Users, delta: "+6,1%", up: true, color: "var(--blue)", bg: "var(--blue-bg)" },
    { label: "Tavoli occupati", value: occupati, suffix: ` / ${tables.length}`, icon: Armchair, delta: `${liberi} liberi`, up: true, color: "var(--accent)", bg: "var(--accent-soft)" },
    { label: "Tempo medio tavolo", value: 58, suffix: " min", icon: Clock3, delta: "-4 min", up: true, color: "var(--yellow)", bg: "var(--yellow-bg)" },
  ];

  return (
    <motion.div variants={container} initial="hidden" animate="show">
      <motion.div className="kpi-grid" variants={container}>
        {kpis.map((k) => {
          const Icon = k.icon;
          return (
            <motion.div className="kpi-card" key={k.label} variants={item} whileHover={{ y: -4, boxShadow: "0 16px 36px rgba(60,45,30,0.14)" }} transition={{ type: "spring", stiffness: 300, damping: 20 }}>
              <div className="kpi-icon" style={{ background: k.bg, color: k.color }}>
                <Icon size={20} strokeWidth={2.3} />
              </div>
              <div className="kpi-label">{k.label}</div>
              <div className="kpi-value">
                <AnimatedNumber value={k.value} prefix={k.prefix || ""} suffix={k.suffix || ""} />
              </div>
              <div className={`kpi-delta ${k.up ? "up" : "down"}`}>
                <TrendingUp size={14} /> {k.delta}
              </div>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.div className="dash-row" variants={item}>
        <div className="dash-panel">
          <div className="dash-panel-head">
            <h3>Incasso settimanale</h3>
            <span className="hint">Ultimi 7 giorni</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={WEEKLY_REVENUE} margin={{ left: -20, top: 6 }}>
              <defs>
                <linearGradient id="rev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#c9632e" stopOpacity={0.45} />
                  <stop offset="100%" stopColor="#c9632e" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 12, fill: "#73685c" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                formatter={(v) => [`€ ${v}`, "Incasso"]}
                contentStyle={{ borderRadius: 12, border: "1px solid #e8e0d3", fontSize: 12.5, fontFamily: "inherit" }}
              />
              <Area type="monotone" dataKey="incasso" stroke="#8a4430" strokeWidth={3} fill="url(#rev)" animationDuration={1100} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="dash-panel">
          <div className="dash-panel-head">
            <h3>Stato sala ora</h3>
          </div>
          <div className="status-mini-grid">
            <div className="status-mini" style={{ background: "var(--green-bg)" }}>
              <div className="status-mini-num" style={{ color: "var(--green)" }}><AnimatedNumber value={liberi} /></div>
              <div className="status-mini-label" style={{ color: "var(--green)" }}>Liberi</div>
            </div>
            <div className="status-mini" style={{ background: "var(--red-bg)" }}>
              <div className="status-mini-num" style={{ color: "var(--red)" }}><AnimatedNumber value={occupati} /></div>
              <div className="status-mini-label" style={{ color: "var(--red)" }}>Occupati</div>
            </div>
            <div className="status-mini" style={{ background: "var(--yellow-bg)" }}>
              <div className="status-mini-num" style={{ color: "var(--yellow)" }}><AnimatedNumber value={pulire} /></div>
              <div className="status-mini-label" style={{ color: "var(--yellow)" }}>Da pulire</div>
            </div>
            <div className="status-mini" style={{ background: "var(--blue-bg)" }}>
              <div className="status-mini-num" style={{ color: "var(--blue)" }}><AnimatedNumber value={prenotati} /></div>
              <div className="status-mini-label" style={{ color: "var(--blue)" }}>Prenotati</div>
            </div>
          </div>
        </div>
      </motion.div>

      <motion.div className="dash-row" variants={item}>
        <div className="dash-panel">
          <div className="dash-panel-head">
            <h3>Flusso coperti per fascia oraria</h3>
            <span className="hint">Oggi</span>
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={HOURLY_FLOW} margin={{ left: -20 }}>
              <XAxis dataKey="ora" tick={{ fontSize: 12, fill: "#73685c" }} axisLine={false} tickLine={false} />
              <YAxis hide />
              <Tooltip
                formatter={(v) => [v, "Coperti"]}
                contentStyle={{ borderRadius: 12, border: "1px solid #e8e0d3", fontSize: 12.5, fontFamily: "inherit" }}
              />
              <Bar dataKey="coperti" radius={[8, 8, 0, 0]} fill="#3c7a5a" animationDuration={1000} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="dash-panel">
          <div className="dash-panel-head">
            <h3>Piatti più ordinati</h3>
            <Soup size={17} color="var(--accent)" />
          </div>
          {TOP_DISHES.map((d, i) => (
            <div className="top-dish-row" key={d.name}>
              <div className="top-dish-rank">{i + 1}</div>
              <div style={{ flex: 1 }}>
                <div className="top-dish-name">{d.name}</div>
                <div className="top-dish-bar-track">
                  <motion.div
                    className="top-dish-bar-fill"
                    initial={{ width: 0 }}
                    animate={{ width: `${(d.qty / TOP_DISHES[0].qty) * 100}%` }}
                    transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                  />
                </div>
              </div>
              <div className="top-dish-qty">{d.qty}×</div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}
