import { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, CalendarHeart } from "lucide-react";

const TIMES = ["12:30", "13:00", "13:30", "19:30", "20:00", "20:30", "21:00", "21:30"];

export default function ReservationSection({ onSubmit }) {
  const [form, setForm] = useState({ name: "", phone: "", people: "2", date: "", time: "20:00", notes: "" });
  const [done, setDone] = useState(false);

  function update(field, value) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim() || !form.date) return;
    onSubmit({
      time: form.time,
      name: form.name.trim(),
      people: Number(form.people),
      phone: form.phone.trim(),
      status: "attesa",
    });
    setDone(true);
  }

  return (
    <section id="prenota" className="pub-resv-section">
      <div className="pub-section pub-resv-layout">
        <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}>
          <span className="pub-kicker">Prenota un tavolo</span>
          <h2 className="pub-h2">Ti aspettiamo a tavola</h2>
          <p className="pub-body-text">
            Compila il form e ti confermeremo la prenotazione entro pochi minuti. Per gruppi superiori a 8 persone, contattaci direttamente per telefono.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 28, color: "var(--ink-soft)", fontSize: 13.5, fontWeight: 600 }}>
            <CalendarHeart size={18} color="var(--accent)" />
            Confermiamo via telefono entro 10 minuti dall'invio
          </div>
        </motion.div>

        <motion.div
          className="pub-resv-form"
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
        >
          {done ? (
            <motion.div className="pub-resv-success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 22 }}>
              <div className="pub-resv-success-icon"><CheckCircle2 size={30} /></div>
              <h3 style={{ fontSize: 22 }}>Richiesta inviata!</h3>
              <p className="pub-body-text">
                Grazie {form.name.split(" ")[0]}, abbiamo ricevuto la tua richiesta per {form.people} persone alle {form.time}. Ti contatteremo al {form.phone} per la conferma.
              </p>
              <button type="button" className="pub-btn pub-btn-ghost" style={{ marginTop: 20 }} onClick={() => { setDone(false); setForm({ name: "", phone: "", people: "2", date: "", time: "20:00", notes: "" }); }}>
                Nuova prenotazione
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="pub-form-row">
                <div className="pub-form-field">
                  <label>Data</label>
                  <input type="date" required value={form.date} onChange={(e) => update("date", e.target.value)} />
                </div>
                <div className="pub-form-field">
                  <label>Orario</label>
                  <select value={form.time} onChange={(e) => update("time", e.target.value)}>
                    {TIMES.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="pub-form-row">
                <div className="pub-form-field">
                  <label>Persone</label>
                  <select value={form.people} onChange={(e) => update("people", e.target.value)}>
                    {Array.from({ length: 8 }, (_, i) => i + 1).map((n) => <option key={n} value={n}>{n} {n === 1 ? "persona" : "persone"}</option>)}
                  </select>
                </div>
                <div className="pub-form-field">
                  <label>Telefono</label>
                  <input type="tel" required placeholder="333 1234567" value={form.phone} onChange={(e) => update("phone", e.target.value)} />
                </div>
              </div>
              <div className="pub-form-row">
                <div className="pub-form-field full">
                  <label>Nome e cognome</label>
                  <input type="text" required placeholder="Mario Rossi" value={form.name} onChange={(e) => update("name", e.target.value)} />
                </div>
              </div>
              <div className="pub-form-row">
                <div className="pub-form-field full">
                  <label>Note (opzionale)</label>
                  <textarea placeholder="Allergie, intolleranze, occasioni speciali..." value={form.notes} onChange={(e) => update("notes", e.target.value)} />
                </div>
              </div>
              <motion.button type="submit" className="pub-btn pub-btn-primary" style={{ width: "100%", justifyContent: "center" }} whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
                Richiedi prenotazione
              </motion.button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
