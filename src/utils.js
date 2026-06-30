import { dishLookup, COVER_CHARGE } from "./data/mockData";

export function computeTotal(table) {
  const sub = (table.items || []).reduce((s, [id, qty]) => s + dishLookup[id].price * qty, 0);
  const cover = (table.covers || 0) * COVER_CHARGE;
  return { sub, cover, total: sub + cover };
}

export function nowString() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
}
