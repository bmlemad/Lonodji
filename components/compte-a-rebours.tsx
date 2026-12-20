"use client";

import { useEffect, useState } from "react";

/* Jours restants avant une date (calculés chez le visiteur, la page étant statique). Avant hydratation : rien. */
export default function CompteARebours({ date, apres }: { date: string; apres: string }) {
  const [jours, setJours] = useState<number | null>(null);
  useEffect(() => {
    const cible = new Date(date + "T00:00:00+01:00").getTime();
    setJours(Math.ceil((cible - Date.now()) / 86400000));
  }, [date]);
  if (jours === null) return null;
  if (jours < 0) return <p className="compte-rebours">{apres}</p>;
  return <p className="compte-rebours" aria-live="polite">{jours === 0 ? "C’est aujourd’hui." : <>Plus que <strong>{jours}</strong> jour{jours > 1 ? "s" : ""}.</>}</p>;
}
