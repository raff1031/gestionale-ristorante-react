import { useState } from "react";
import { motion } from "framer-motion";
import { Lock } from "lucide-react";

// Soft deterrent only — the code ships in the public JS bundle and is not real
// access control. Good enough to keep a shared preview link from being indexed
// or stumbled upon, not to protect anything sensitive.
const ACCESS_CODE = "osteria2026";
const SESSION_KEY = "sala-conto-unlocked";

export default function PasscodeGate({ children }) {
  const [unlocked, setUnlocked] = useState(() => sessionStorage.getItem(SESSION_KEY) === "1");
  const [value, setValue] = useState("");
  const [error, setError] = useState(false);

  if (unlocked) return children;

  function handleSubmit(e) {
    e.preventDefault();
    if (value.trim().toLowerCase() === ACCESS_CODE) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setUnlocked(true);
    } else {
      setError(true);
      setValue("");
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "var(--bg)", backgroundImage: "var(--bg-grad)" }}>
      <motion.form
        onSubmit={handleSubmit}
        initial={{ opacity: 0, y: 16, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 26 }}
        style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: 24, padding: 36, width: 360, maxWidth: "90vw", boxShadow: "var(--shadow-lg)", textAlign: "center" }}
      >
        <div style={{ width: 52, height: 52, borderRadius: 16, background: "var(--accent-soft)", color: "var(--accent)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 18px" }}>
          <Lock size={22} />
        </div>
        <h2 style={{ fontSize: 19, marginBottom: 6 }}>Anteprima riservata</h2>
        <p style={{ fontSize: 13, color: "var(--ink-soft)", marginBottom: 22, lineHeight: 1.5 }}>
          Questo è un mockup dimostrativo. Inserisci il codice ricevuto per accedere.
        </p>
        <input
          autoFocus
          type="text"
          value={value}
          onChange={(e) => { setValue(e.target.value); setError(false); }}
          placeholder="Codice di accesso"
          style={{
            width: "100%", border: `1px solid ${error ? "var(--red)" : "var(--border)"}`, borderRadius: 11,
            padding: "12px 14px", fontSize: 14, fontFamily: "inherit", textAlign: "center", marginBottom: 14,
            background: "var(--surface-alt)", color: "var(--ink)",
          }}
        />
        {error && <div style={{ color: "var(--red)", fontSize: 12.5, fontWeight: 600, marginBottom: 14 }}>Codice non valido, riprova.</div>}
        <button type="submit" className="pub-btn pub-btn-primary" style={{ width: "100%", justifyContent: "center" }}>
          Accedi
        </button>
      </motion.form>
    </div>
  );
}
