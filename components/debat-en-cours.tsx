"use client";

import { useEffect } from "react";

/* Met en avant, chez le visiteur, le débat du mois courant (la page est statique). */
export default function DebatEnCours() {
  useEffect(() => {
    const m = new Date().toISOString().slice(0, 7);
    const el = document.getElementById(`debat-${m}`);
    if (el) { el.classList.add("debat--en-cours"); const b = el.querySelector(".debat-badge"); if (b) b.textContent = "Débat en cours"; }
  }, []);
  return null;
}
