import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Flame, CheckCircle2, X, Users, Clock3, Receipt, ClipboardList } from "lucide-react";
import { dishLookup, categoryOf } from "../data/mockData";
import { computeTotal } from "../utils";
import MenuPickerModal from "./MenuPickerModal";

const SPLIT_OPTIONS = [
  { key: "nessuna", label: "Nessuna" },
  { key: "persona", label: "Per persona" },
  { key: "portata", label: "Per portata" },
];

export default function OrderView({ table, onBack, onAddItem, onRemoveItem, onUpdateNote, onSendKitchen, onCloseBill }) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const [split, setSplit] = useState("nessuna");
  const [activeNoteIdx, setActiveNoteIdx] = useState(null);

  if (!table) return null;
  const { sub, cover, total } = computeTotal(table);
  const items = table.items || [];
  const splitIndex = SPLIT_OPTIONS.findIndex((o) => o.key === split);

  let splitContent = null;
  if (split === "persona") {
    const per = table.covers ? total / table.covers : total;
    splitContent = <>Diviso per <b>{table.covers} persone</b>: <b>€ {per.toFixed(2)}</b> a testa</>;
  } else if (split === "portata") {
    const groups = {};
    items.forEach(([id, qty]) => {
      const cat = categoryOf(id);
      groups[cat] = (groups[cat] || 0) + dishLookup[id].price * qty;
    });
    splitContent = Object.keys(groups).length === 0
      ? "Nessun piatto da dividere per portata."
      : Object.entries(groups).map(([c, amt], i) => (
          <span key={c}>{i > 0 && " · "}{c}: <b>€ {amt.toFixed(2)}</b></span>
        ));
  }

  return (
    <div>
      <div className="table-info-strip">
        <div className="info-chip"><Users size={15} /> <b>{table.covers}</b> coperti</div>
        <div className="info-chip"><Clock3 size={15} /> Aperto alle <b>{table.opened}</b></div>
        <div className="info-chip"><Receipt size={15} /> Stato <b style={{ textTransform: "capitalize" }}>{table.status}</b></div>
        <div className="info-chip">🙋 Cameriere <b>Marco R.</b></div>
      </div>

      <div className="content">
        <motion.div
          className="order-layout"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.32 }}
        >
          <div className="panel">
            <div className="panel-head">
              <h2>Comanda</h2>
              <motion.button whileTap={{ scale: 0.95 }} className="btn btn-primary btn-sm" onClick={() => setPickerOpen(true)}>
                <Plus size={15} /> Aggiungi piatto
              </motion.button>
            </div>
            <div className="panel-body">
              {items.length === 0 ? (
                <div className="empty-order">
                  <ClipboardList size={34} />
                  <div>Nessun piatto ordinato.<br />Usa "Aggiungi piatto" per iniziare la comanda.</div>
                </div>
              ) : (
                items.map((entry, idx) => {
                  const [id, qty, note] = entry;
                  const dish = dishLookup[id];
                  return (
                    <motion.div
                      key={`${id}-${idx}`}
                      layout
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ type: "spring", stiffness: 340, damping: 30 }}
                      className="order-item"
                    >
                      <div className="qty-pill">{qty}×</div>
                      <div className="order-item-info">
                        <div className="order-item-name">{dish.name}</div>
                        {note ? (
                          <div className="order-item-note">📝 {note}</div>
                        ) : activeNoteIdx === idx ? (
                          <div className="note-row">
                            <input
                              autoFocus
                              type="text"
                              placeholder="Aggiungi nota (es. senza glutine)"
                              onBlur={(e) => { onUpdateNote(idx, e.target.value.trim()); setActiveNoteIdx(null); }}
                              onKeyDown={(e) => { if (e.key === "Enter") e.target.blur(); }}
                            />
                          </div>
                        ) : (
                          <div
                            style={{ fontSize: 12, color: "var(--ink-faint)", marginTop: 3, cursor: "pointer", fontWeight: 600 }}
                            onClick={() => setActiveNoteIdx(idx)}
                          >
                            + aggiungi nota
                          </div>
                        )}
                      </div>
                      <div className="order-item-price">€ {(dish.price * qty).toFixed(2)}</div>
                      <motion.button whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.9 }} className="order-item-del" onClick={() => onRemoveItem(idx)}>
                        <X size={14} />
                      </motion.button>
                    </motion.div>
                  );
                })
              )}
            </div>
          </div>

          <div className="panel">
            <div className="panel-head"><h2>Riepilogo conto</h2></div>
            <div className="panel-body">
              <div className="bill-row"><span>Subtotale</span><span>€ {sub.toFixed(2)}</span></div>
              <div className="bill-row"><span>Coperto (×{table.covers})</span><span>€ {cover.toFixed(2)}</span></div>
              <div className="bill-row total">
                <span>Totale</span>
                <motion.span key={total.toFixed(2)} initial={{ scale: 1.15 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 400 }}>
                  € {total.toFixed(2)}
                </motion.span>
              </div>

              <div className="order-actions">
                <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn btn-ghost" onClick={onSendKitchen}>
                  <Flame size={16} color="var(--accent)" /> Invia in cucina
                </motion.button>
                <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }} className="btn btn-primary" onClick={onCloseBill}>
                  <CheckCircle2 size={16} /> Chiudi conto
                </motion.button>
              </div>

              <div className="split-box">
                <div className="split-box-title">Dividi il conto</div>
                <div className="split-options">
                  <motion.div
                    className="split-bg"
                    animate={{ left: `${(splitIndex / 3) * 100}%`, width: "33.333%" }}
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    style={{ top: 4, bottom: 4 }}
                  />
                  {SPLIT_OPTIONS.map((o) => (
                    <div key={o.key} className={`split-opt${split === o.key ? " active" : ""}`} onClick={() => setSplit(o.key)}>
                      {o.label}
                    </div>
                  ))}
                </div>
                {split !== "nessuna" && (
                  <motion.div
                    key={split}
                    className="split-result"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.2 }}
                  >
                    {splitContent}
                  </motion.div>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <MenuPickerModal
        open={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onPick={(id) => { onAddItem(id); setPickerOpen(false); }}
      />
    </div>
  );
}
