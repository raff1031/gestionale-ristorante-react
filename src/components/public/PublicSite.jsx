import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  ChevronDown, MapPin, Phone, Mail, Clock, Leaf, Wheat, Award, UtensilsCrossed,
} from "lucide-react";
import AnimatedNumber from "../AnimatedNumber";
import MenuShowcase from "./MenuShowcase";
import ReservationSection from "./ReservationSection";
import { RESTAURANT, dishLookup } from "../../data/mockData";

const NAV_LINKS = [
  { id: "storia", label: "La nostra storia" },
  { id: "menu", label: "Menu" },
  { id: "galleria", label: "Galleria" },
  { id: "prenota", label: "Prenota" },
  { id: "contatti", label: "Contatti" },
];

const GALLERY = [
  { label: "La sala", grad: "linear-gradient(140deg,#caa46f,#8a4430)", tall: true },
  { label: "Il nostro pane", grad: "linear-gradient(140deg,#e8c79a,#b8862e)" },
  { label: "Tagliatelle al ragù", grad: "linear-gradient(140deg,#d98a5e,#7a3b2e)" },
  { label: "La cantina", grad: "linear-gradient(140deg,#9c7a52,#3e1d16)" },
  { label: "Il dehor", grad: "linear-gradient(140deg,#bcd4bd,#3c7a5a)" },
  { label: "Dolci della casa", grad: "linear-gradient(140deg,#f0c9a8,#c9632e)", tall: true },
];

function useScrolled() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    function onScroll() { setScrolled(window.scrollY > 40); }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return scrolled;
}

function scrollTo(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export default function PublicSite({ onAddReservation, onEnterStaff }) {
  const scrolled = useScrolled();
  const highlightDishes = RESTAURANT.highlights.map((id) => dishLookup[id]);

  return (
    <div className="pub">
      <nav className={`pub-nav${scrolled ? " scrolled" : ""}`}>
        <div className="pub-nav-brand"><span className="dot" />{RESTAURANT.name}</div>
        <div className="pub-nav-links">
          {NAV_LINKS.map((l) => (
            <div key={l.id} className="pub-nav-link" onClick={() => scrollTo(l.id)}>{l.label}</div>
          ))}
        </div>
        <div className="pub-nav-staff" onClick={onEnterStaff}>Area staff →</div>
      </nav>

      {/* HERO */}
      <section className="pub-hero">
        <div className="pub-hero-bg" />
        <motion.div
          className="pub-hero-blob"
          style={{ width: 360, height: 360, background: "#c9632e", top: "10%", left: "-8%" }}
          animate={{ y: [0, 24, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="pub-hero-blob"
          style={{ width: 300, height: 300, background: "#3c7a5a", bottom: "5%", right: "-6%" }}
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="pub-eyebrow">Dal 1987 · Bologna</div>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}>
          {RESTAURANT.tagline.split(",")[0]},<br /><span className="accent-word">{RESTAURANT.tagline.split(",")[1]}</span>
        </motion.h1>
        <motion.p className="lead" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}>
          {RESTAURANT.intro}
        </motion.p>
        <motion.div className="pub-hero-ctas" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.3 }}>
          <motion.button className="pub-btn pub-btn-primary" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => scrollTo("prenota")}>
            <UtensilsCrossed size={16} /> Prenota un tavolo
          </motion.button>
          <motion.button className="pub-btn pub-btn-ghost" whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={() => scrollTo("menu")}>
            Vedi il menu
          </motion.button>
        </motion.div>
        <motion.div className="pub-scroll-cue" animate={{ y: [0, 8, 0] }} transition={{ duration: 1.8, repeat: Infinity }}>
          Scopri di più <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* STATS */}
      <div className="pub-stats">
        {RESTAURANT.stats.map((s) => (
          <div className="pub-stat" key={s.label}>
            <div className="pub-stat-num"><AnimatedNumber value={s.value} duration={1400} /></div>
            <div className="pub-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      {/* ABOUT / STORIA */}
      <motion.section
        id="storia"
        className="pub-section pub-about"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="pub-about-visual">
          <div className="pub-about-visual-card">
            <div className="q">"Ogni piatto che esce dalla nostra cucina porta con sé tre generazioni di ricette di famiglia."</div>
            <div className="a">— Famiglia Conti, proprietari</div>
          </div>
        </div>
        <div>
          <span className="pub-kicker">La nostra storia</span>
          <h2 className="pub-h2">Tradizione che si rinnova ogni giorno</h2>
          <p className="pub-body-text">{RESTAURANT.intro} Oggi come allora, ogni piatto nasce da ingredienti selezionati a km zero e dalla passione per l'ospitalità.</p>
          <div className="pub-about-list">
            <div className="pub-about-item">
              <div className="pub-about-item-icon"><Leaf size={17} /></div>
              <div><b>Ingredienti a km zero</b><p>Filiera corta con produttori locali selezionati.</p></div>
            </div>
            <div className="pub-about-item">
              <div className="pub-about-item-icon"><Wheat size={17} /></div>
              <div><b>Pasta fresca fatta a mano</b><p>Sfogliata ogni mattina nel nostro laboratorio interno.</p></div>
            </div>
            <div className="pub-about-item">
              <div className="pub-about-item-icon"><Award size={17} /></div>
              <div><b>Riconosciuta dalla critica</b><p>Premiata tra le migliori osterie della regione dal 2019.</p></div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* MENU HIGHLIGHTS strip */}
      <div className="pub-section pub-section-tight" style={{ paddingTop: 0 }}>
        <div className="pub-menu-grid" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px,1fr))" }}>
          {highlightDishes.map((d, i) => (
            <motion.div
              key={d.id}
              className="pub-dish-card"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: i * 0.06 }}
              whileHover={{ y: -4 }}
              style={{ borderColor: "var(--accent-soft)" }}
            >
              <span className="tag" style={{ alignSelf: "flex-start" }}>Consigliato dallo chef</span>
              <div className="pub-dish-card-top"><div className="pub-dish-name">{d.name}</div><div className="pub-dish-price">€ {d.price.toFixed(2)}</div></div>
              <div className="pub-dish-desc">{d.desc}</div>
            </motion.div>
          ))}
        </div>
      </div>

      <MenuShowcase />

      {/* GALLERY */}
      <motion.section
        id="galleria"
        className="pub-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="pub-section-head center">
          <span className="pub-kicker">Galleria</span>
          <h2 className="pub-h2">Un assaggio della nostra casa</h2>
        </div>
        <div className="pub-gallery">
          {GALLERY.map((g, i) => (
            <motion.div
              key={g.label}
              className={`pub-gallery-item${g.tall ? " tall" : ""}`}
              style={{ background: g.grad }}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              whileHover={{ scale: 1.03 }}
            >
              <div className="label">{g.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <ReservationSection onSubmit={onAddReservation} />

      {/* CONTACT */}
      <motion.section
        id="contatti"
        className="pub-section"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="pub-section-head">
          <span className="pub-kicker">Dove siamo</span>
          <h2 className="pub-h2">Vieni a trovarci</h2>
        </div>
        <div className="pub-contact">
          <div className="pub-map">
            <div className="pub-map-pin">
              <div className="pub-map-pin-dot"><MapPin size={18} /></div>
            </div>
          </div>
          <div className="pub-contact-card">
            <div className="pub-contact-row">
              <MapPin size={18} />
              <div><b>Indirizzo</b><span>{RESTAURANT.address}</span></div>
            </div>
            <div className="pub-contact-row">
              <Phone size={18} />
              <div><b>Telefono</b><span>{RESTAURANT.phone}</span></div>
            </div>
            <div className="pub-contact-row">
              <Mail size={18} />
              <div><b>Email</b><span>{RESTAURANT.email}</span></div>
            </div>
            <div className="pub-contact-row">
              <Clock size={18} />
              <div>
                <b>Orari</b>
                {RESTAURANT.hours.map((h) => (
                  <span key={h.day} style={{ display: "block" }}>{h.day}: {h.time}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FOOTER */}
      <footer className="pub-footer">
        <div className="pub-footer-inner">
          <div>
            <div className="pub-footer-brand">{RESTAURANT.name}</div>
            <div className="pub-footer-tag">{RESTAURANT.intro}</div>
          </div>
          <div className="pub-footer-links">
            <div className="pub-footer-col">
              <b>Esplora</b>
              {NAV_LINKS.map((l) => <div key={l.id} onClick={() => scrollTo(l.id)}>{l.label}</div>)}
            </div>
            <div className="pub-footer-col">
              <b>Contatti</b>
              <div>{RESTAURANT.phone}</div>
              <div>{RESTAURANT.email}</div>
              <div>{RESTAURANT.address}</div>
            </div>
          </div>
        </div>
        <div className="pub-footer-bottom">
          <span>© 2026 {RESTAURANT.name}. Tutti i diritti riservati.</span>
          <span className="pub-footer-staff-link" onClick={onEnterStaff}>Accesso gestionale staff →</span>
        </div>
      </footer>
    </div>
  );
}
