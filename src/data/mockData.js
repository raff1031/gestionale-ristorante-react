export const MENU = {
  Antipasti: [
    { id: "a1", name: "Tagliere di salumi e formaggi", price: 14, desc: "Selezione di salumi locali, formaggi stagionati, miele e confetture", allergeni: "Lattosio", out: false },
    { id: "a2", name: "Carpaccio di manzo", price: 13, desc: "Rucola, scaglie di grana, riduzione balsamica", allergeni: "Lattosio", out: false },
    { id: "a3", name: "Burrata pugliese", price: 11, desc: "Pomodorini confit, basilico, pane tostato", allergeni: "Lattosio, Glutine", out: true },
    { id: "a4", name: "Polpo alla griglia", price: 15, desc: "Crema di patate, olive taggiasche", allergeni: "Molluschi", out: false },
    { id: "a5", name: "Bruschette miste", price: 8, desc: "Pomodoro fresco, crema di olive, lardo e miele", allergeni: "Glutine", out: false },
  ],
  Primi: [
    { id: "p1", name: "Tagliatelle al ragù", price: 13, desc: "Pasta fresca fatta in casa, ragù di manzo cottura lenta", allergeni: "Glutine, Uova", out: false },
    { id: "p2", name: "Risotto ai funghi porcini", price: 15, desc: "Riso Carnaroli, porcini freschi, parmigiano 24 mesi", allergeni: "Lattosio", out: false },
    { id: "p3", name: "Spaghetti alle vongole", price: 16, desc: "Vongole veraci, aglio, prezzemolo, vino bianco", allergeni: "Glutine, Molluschi", out: false },
    { id: "p4", name: "Gnocchi al pesto", price: 12, desc: "Gnocchi di patata, pesto genovese, pinoli", allergeni: "Glutine, Frutta a guscio", out: false },
    { id: "p5", name: "Lasagna della casa", price: 13, desc: "Strati di pasta fresca, besciamella, ragù", allergeni: "Glutine, Lattosio, Uova", out: true },
    { id: "p6", name: "Orecchiette cime di rapa", price: 12, desc: "Acciughe, peperoncino, pangrattato croccante", allergeni: "Glutine, Pesce", out: false },
  ],
  Secondi: [
    { id: "s1", name: "Tagliata di manzo", price: 22, desc: "Rucola, grana, riduzione di aceto balsamico", allergeni: "Lattosio", out: false },
    { id: "s2", name: "Branzino al forno", price: 20, desc: "Patate, olive, pomodorini, vino bianco", allergeni: "Pesce", out: false },
    { id: "s3", name: "Costoletta alla milanese", price: 19, desc: "Impanata e fritta, servita con limone", allergeni: "Glutine, Uova, Lattosio", out: false },
    { id: "s4", name: "Filetto al pepe verde", price: 24, desc: "Salsa al pepe verde, patate arrosto", allergeni: "Lattosio", out: false },
    { id: "s5", name: "Parmigiana di melanzane", price: 14, desc: "Melanzane fritte, pomodoro, mozzarella, basilico", allergeni: "Lattosio", out: false },
  ],
  Dolci: [
    { id: "d1", name: "Tiramisù della casa", price: 7, desc: "Ricetta tradizionale, mascarpone e caffè", allergeni: "Lattosio, Uova, Glutine", out: false },
    { id: "d2", name: "Panna cotta ai frutti di bosco", price: 6, desc: "Panna fresca, coulis di frutti di bosco", allergeni: "Lattosio", out: false },
    { id: "d3", name: "Cannolo siciliano", price: 6, desc: "Ricotta fresca, gocce di cioccolato, pistacchio", allergeni: "Lattosio, Glutine, Frutta a guscio", out: false },
    { id: "d4", name: "Torta al cioccolato fondente", price: 7, desc: "Cuore morbido, gelato alla vaniglia", allergeni: "Lattosio, Uova, Glutine", out: true },
  ],
  Bevande: [
    { id: "b1", name: "Acqua naturale / frizzante", price: 2.5, desc: "75cl", allergeni: "—", out: false },
    { id: "b2", name: "Calice vino della casa", price: 5, desc: "Rosso, bianco o rosato", allergeni: "Solfiti", out: false },
    { id: "b3", name: "Birra artigianale alla spina", price: 6, desc: "0,4L — bionda o IPA", allergeni: "Glutine", out: false },
    { id: "b4", name: "Caffè", price: 1.5, desc: "Espresso o decaffeinato", allergeni: "—", out: false },
    { id: "b5", name: "Soft drink", price: 3.5, desc: "Coca-Cola, aranciata, tè freddo", allergeni: "—", out: false },
  ],
};

export const dishLookup = Object.values(MENU).flat().reduce((acc, d) => {
  acc[d.id] = d;
  return acc;
}, {});

export const categoryOf = (id) =>
  Object.entries(MENU).find(([, dishes]) => dishes.some((d) => d.id === id))?.[0];

export const INITIAL_TABLES = [
  { id: 1, room: "interno", covers: 4, status: "libero", items: [] },
  { id: 2, room: "interno", covers: 2, status: "occupato", opened: "12:30", items: [["p1", 1, ""], ["s1", 1, "cottura media"], ["b2", 2, ""]] },
  { id: 3, room: "interno", covers: 6, status: "occupato", opened: "12:48", items: [["a1", 1, ""], ["p3", 2, ""], ["p5", 1, "senza glutine"], ["b1", 3, ""]] },
  { id: 4, room: "interno", covers: 2, status: "pulire", items: [] },
  { id: 5, room: "interno", covers: 4, status: "occupato", opened: "12:48", items: [["a4", 1, ""], ["p2", 2, ""], ["s2", 1, ""], ["d1", 2, ""], ["b2", 2, ""]] },
  { id: 6, room: "interno", covers: 2, status: "prenotato", prenotato: "20:30 — Bianchi", items: [] },
  { id: 7, room: "interno", covers: 8, status: "libero", items: [] },
  { id: 8, room: "interno", covers: 4, status: "occupato", opened: "13:05", items: [["a2", 2, ""], ["s4", 2, "ben cotta"]] },
  { id: 9, room: "dehor", covers: 2, status: "libero", items: [] },
  { id: 10, room: "dehor", covers: 4, status: "pulire", items: [] },
  { id: 11, room: "dehor", covers: 2, status: "occupato", opened: "13:12", items: [["b1", 2, ""], ["a5", 1, ""]] },
  { id: 12, room: "dehor", covers: 6, status: "prenotato", prenotato: "21:00 — Russo", items: [] },
  { id: 13, room: "dehor", covers: 4, status: "libero", items: [] },
  { id: 14, room: "dehor", covers: 2, status: "libero", items: [] },
];

export const INITIAL_RESERVATIONS = [
  { id: 1, time: "12:30", name: "Famiglia Conti", people: 4, phone: "347 220 1183", status: "confermata" },
  { id: 2, time: "13:00", name: "Laura Esposito", people: 2, phone: "339 552 0098", status: "confermata" },
  { id: 3, time: "13:15", name: "Ufficio Marchetti & Soci", people: 8, phone: "335 778 4421", status: "attesa" },
  { id: 4, time: "19:30", name: "Anniversario De Luca", people: 2, phone: "348 902 1156", status: "confermata" },
  { id: 5, time: "20:00", name: "Greco — compleanno", people: 6, phone: "320 441 9987", status: "confermata" },
  { id: 6, time: "20:30", name: "Bianchi", people: 2, phone: "333 678 4502", status: "confermata" },
  { id: 7, time: "21:00", name: "Russo", people: 6, phone: "347 119 8820", status: "attesa" },
  { id: 8, time: "21:30", name: "Ferraro", people: 3, phone: "351 220 7765", status: "attesa" },
];

export const COVER_CHARGE = 2;

export const WEEKLY_REVENUE = [
  { day: "Lun", incasso: 1840 },
  { day: "Mar", incasso: 2010 },
  { day: "Mer", incasso: 1760 },
  { day: "Gio", incasso: 2240 },
  { day: "Ven", incasso: 3120 },
  { day: "Sab", incasso: 3680 },
  { day: "Dom", incasso: 2950 },
];

export const HOURLY_FLOW = [
  { ora: "12", coperti: 8 },
  { ora: "13", coperti: 34 },
  { ora: "14", coperti: 21 },
  { ora: "19", coperti: 12 },
  { ora: "20", coperti: 38 },
  { ora: "21", coperti: 44 },
  { ora: "22", coperti: 19 },
];

export const TOP_DISHES = [
  { name: "Tagliatelle al ragù", qty: 38 },
  { name: "Tagliata di manzo", qty: 31 },
  { name: "Tiramisù della casa", qty: 29 },
  { name: "Risotto ai funghi porcini", qty: 24 },
];

export const RESTAURANT = {
  name: "Osteria del Borgo",
  tagline: "Cucina di tradizione, cuore in pentola",
  intro: "Dal 1987 portiamo in tavola i sapori autentici della cucina italiana, con ingredienti freschi scelti ogni mattina al mercato e ricette tramandate in famiglia da tre generazioni.",
  address: "Via Roma 24, 40121 Bologna",
  phone: "051 234 5678",
  email: "info@osteriadelborgo.it",
  hours: [
    { day: "Lun – Ven", time: "12:30 – 14:30 · 19:30 – 22:30" },
    { day: "Sabato", time: "12:30 – 15:00 · 19:00 – 23:00" },
    { day: "Domenica", time: "12:30 – 15:00" },
  ],
  stats: [
    { label: "Anni di storia", value: 38 },
    { label: "Piatti del menu", value: 25 },
    { label: "Recensioni 5 stelle", value: 1240 },
  ],
  highlights: ["a1", "p1", "s1", "d1"],
};
