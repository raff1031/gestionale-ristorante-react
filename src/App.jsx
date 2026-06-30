import { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import Dashboard from "./components/Dashboard";
import TablesView from "./components/TablesView";
import OrderView from "./components/OrderView";
import MenuView from "./components/MenuView";
import ReservationsView from "./components/ReservationsView";
import ToastStack from "./components/ToastStack";
import PublicSite from "./components/public/PublicSite";
import { INITIAL_TABLES, INITIAL_RESERVATIONS, MENU } from "./data/mockData";
import { nowString } from "./utils";

const pageVariants = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -10 },
};

export default function App() {
  const [siteMode, setSiteMode] = useState("public");
  const [view, setView] = useState("dashboard");
  const [tables, setTables] = useState(INITIAL_TABLES);
  const [reservations, setReservations] = useState(INITIAL_RESERVATIONS);
  const [menu, setMenu] = useState(MENU);
  const [currentTableId, setCurrentTableId] = useState(null);
  const [toasts, setToasts] = useState([]);
  const toastId = useRef(0);

  function showToast(message) {
    const id = ++toastId.current;
    setToasts((t) => [...t, { id, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 2400);
  }

  function updateCurrentTable(updater) {
    setTables((prev) => prev.map((t) => (t.id === currentTableId ? updater(t) : t)));
  }

  function openTable(id) {
    const t = tables.find((x) => x.id === id);
    if (t.status === "libero") {
      setTables((prev) => prev.map((x) => (x.id === id ? { ...x, status: "occupato", opened: nowString(), items: [] } : x)));
    } else if (t.status === "prenotato") {
      showToast(`Tavolo ${id} prenotato per le ${t.prenotato.split(" — ")[0]} — apri per inserire l'ordine`);
    }
    setCurrentTableId(id);
    setView("order");
  }

  function addItem(dishId) {
    updateCurrentTable((t) => {
      const items = [...(t.items || [])];
      const idx = items.findIndex(([id, , note]) => id === dishId && !note);
      if (idx >= 0) items[idx] = [items[idx][0], items[idx][1] + 1, items[idx][2]];
      else items.push([dishId, 1, ""]);
      return { ...t, items };
    });
  }

  function removeItem(idx) {
    updateCurrentTable((t) => ({ ...t, items: t.items.filter((_, i) => i !== idx) }));
  }

  function updateNote(idx, note) {
    updateCurrentTable((t) => {
      const items = t.items.map((entry, i) => (i === idx ? [entry[0], entry[1], note] : entry));
      return { ...t, items };
    });
  }

  function sendToKitchen() {
    const t = tables.find((x) => x.id === currentTableId);
    if (!t.items || t.items.length === 0) { showToast("Nessun piatto da inviare"); return; }
    showToast("Comanda inviata in cucina");
  }

  function closeBill() {
    setTables((prev) => prev.map((t) => (t.id === currentTableId ? { ...t, status: "pulire" } : t)));
    showToast(`Conto del Tavolo ${currentTableId} chiuso — tavolo da pulire`);
    setView("tables");
  }

  function toggleAvailability(dishId) {
    let dishName = "";
    let nowOut = false;
    setMenu((prev) => {
      const next = {};
      for (const [cat, dishes] of Object.entries(prev)) {
        next[cat] = dishes.map((d) => {
          if (d.id === dishId) {
            dishName = d.name;
            nowOut = !d.out;
            return { ...d, out: !d.out };
          }
          return d;
        });
      }
      return next;
    });
    setTimeout(() => showToast(nowOut ? `${dishName} segnato come esaurito` : `${dishName} di nuovo disponibile`), 0);
  }

  function deleteReservation(id) {
    const r = reservations.find((x) => x.id === id);
    setReservations((prev) => prev.filter((x) => x.id !== id));
    showToast(`Prenotazione di ${r.name} eliminata`);
  }

  function addReservationFromPublicSite(resv) {
    setReservations((prev) => [...prev, { ...resv, id: Math.max(0, ...prev.map((r) => r.id)) + 1 }]);
    showToast(`Nuova prenotazione dal sito: ${resv.name}`);
  }

  const currentTable = tables.find((t) => t.id === currentTableId);

  if (siteMode === "public") {
    return (
      <PublicSite
        onAddReservation={addReservationFromPublicSite}
        onEnterStaff={() => setSiteMode("staff")}
      />
    );
  }

  let pageContent = null;
  if (view === "dashboard") {
    pageContent = (
      <>
        <Topbar title="Riepilogo" subtitle="Vista d'insieme della sala · oggi" showClock />
        <div className="content">
          <Dashboard tables={tables} reservations={reservations} />
        </div>
      </>
    );
  } else if (view === "tables") {
    pageContent = (
      <>
        <Topbar
          title="Mappa Tavoli"
          subtitle={`Sala Principale · ${tables.length} tavoli`}
          showClock
          right={<button className="btn btn-ghost btn-sm" onClick={() => showToast("Apertura modulo nuovo tavolo (demo)")}><Plus size={15} /> Nuovo Tavolo</button>}
        />
        <div className="content">
          <TablesView tables={tables} onOpenTable={openTable} />
        </div>
      </>
    );
  } else if (view === "order" && currentTable) {
    pageContent = (
      <>
        <Topbar title={`Tavolo ${currentTable.id}`} subtitle="Comanda in corso" onBack={() => setView("tables")} />
        <OrderView
          table={currentTable}
          onAddItem={addItem}
          onRemoveItem={removeItem}
          onUpdateNote={updateNote}
          onSendKitchen={sendToKitchen}
          onCloseBill={closeBill}
        />
      </>
    );
  } else if (view === "menu") {
    pageContent = (
      <>
        <Topbar
          title="Gestione Menu"
          subtitle={`${Object.values(menu).flat().length} piatti · ${Object.keys(menu).length} categorie`}
          right={<button className="btn btn-primary" onClick={() => showToast("Apertura modulo nuovo piatto (demo)")}><Plus size={15} /> Nuovo piatto</button>}
        />
        <div className="content">
          <MenuView
            menu={menu}
            onToggleAvailability={toggleAvailability}
            onEditDish={(d) => showToast(`Modifica piatto: ${d.name} (demo)`)}
          />
        </div>
      </>
    );
  } else if (view === "reservations") {
    pageContent = (
      <>
        <Topbar
          title="Prenotazioni"
          subtitle="Lunedì 30 Giugno 2026"
          right={<button className="btn btn-primary" onClick={() => showToast("Apertura modulo nuova prenotazione (demo)")}><Plus size={15} /> Nuova prenotazione</button>}
        />
        <div className="content">
          <ReservationsView
            reservations={reservations}
            onDelete={deleteReservation}
            onEdit={(r) => showToast(`Modifica prenotazione di ${r.name} (demo)`)}
            onChangeDay={() => showToast("Visualizzazione prenotazioni per il giorno selezionato (demo)")}
          />
        </div>
      </>
    );
  }

  return (
    <div className="app">
      <Sidebar active={view === "order" ? "tables" : view} onNavigate={setView} onExitToPublic={() => setSiteMode("public")} />
      <div className="main">
        <motion.div key={view} variants={pageVariants} initial="initial" animate="animate" transition={{ duration: 0.28, ease: "easeOut" }}>
          {pageContent}
        </motion.div>
      </div>
      <ToastStack toasts={toasts} />
    </div>
  );
}
