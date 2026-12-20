"use client";

import RetourFormulaire from "@/components/retour-formulaire";
import { useRef, useState } from "react";
import { FORMULAIRES_URL } from "@/lib/formulaires";

/* Annonce de participation à l'assemblée générale de relance (20/12/2026), formulaire « participation-ag ».
   Sert à compter à l'avance les présents et les procurations ; ne remplace ni la convocation ni la procuration
   écrite, que le bureau publiera. Aucune réponse n'est publiée. */

const MODES = ["Je serai présent·e", "Je donnerai procuration à un autre membre", "Je ne pourrai pas venir"];

export default function ParticipationAgForm({ whatsapp }: { whatsapp: string }) {
  const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret");
  const [mode, setMode] = useState("");
  const form = useRef<HTMLFormElement>(null);

  async function envoyer(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form.current) return;
    setEtat("envoi");
    try {
      const body = new URLSearchParams(new FormData(form.current) as unknown as Record<string, string>);
      const res = await fetch(FORMULAIRES_URL, { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!res.ok) throw new Error(String(res.status));
      setEtat("ok");
    } catch {
      setEtat("erreur");
    }
  }

  if (etat === "ok") return <RetourFormulaire className="form-note form-success" role="status">Merci : votre réponse est enregistrée. Rendez-vous le samedi 30 janvier 2027 au CFOD, à N’Djamena, à 10 h 30 ; vous recevrez la convocation dès qu’elle sera publiée.</RetourFormulaire>;

  return (
    <form ref={form} action={FORMULAIRES_URL} id="formulaire-participation-ag" method="POST" name="participation-ag" onSubmit={envoyer}>
      <input name="form-name" type="hidden" value="participation-ag" />
      <input autoComplete="off" name="_honey" style={{ display: "none" }} tabIndex={-1} type="text" />
      <fieldset>
        <legend>Vous</legend>
        <div className="dp-deux">
          <div className="field"><label htmlFor="ag-nom">Nom et prénoms *</label><input autoComplete="name" id="ag-nom" name="nom" required type="text" /></div>
          <div className="field"><label htmlFor="ag-ville">Ville et pays</label><input id="ag-ville" name="ville" placeholder="Bédjondo, Koumra, N’Djamena, Paris…" type="text" /></div>
        </div>
        <div className="field"><label htmlFor="ag-contact">Téléphone, WhatsApp ou e-mail *</label><input id="ag-contact" name="contact" required type="text" /></div>
      </fieldset>
      <fieldset>
        <legend>Votre participation</legend>
        <div className="field">
          <label htmlFor="ag-mode">Le 30 janvier 2027 *</label>
          <select id="ag-mode" name="participation" onChange={(e) => setMode(e.target.value)} required value={mode}>
            <option value="">Choisir</option>
            {MODES.map((m) => <option key={m}>{m}</option>)}
          </select>
        </div>
        {mode === MODES[1] ? <div className="field"><label htmlFor="ag-mandataire">À qui pensez-vous donner procuration ?</label><input id="ag-mandataire" name="mandataire" type="text" /><span className="hint">Imprimez le <a href="/organisation/procuration-ag-2027.pdf" download>modèle de procuration</a>, signez-le et confiez-le à votre mandataire.</span></div> : null}
        <div className="field"><label htmlFor="ag-question">Une question ou un point que vous souhaitez voir abordé</label><textarea id="ag-question" name="question" rows={3} /></div>
      </fieldset>
      <fieldset>
        <legend>L’accord</legend>
        <label className="check check--consentement"><input name="consentement" required type="checkbox" value="oui" /> <span>J’accepte que ces informations soient conservées par le bureau pour préparer l’assemblée générale, chez notre hébergeur aux États-Unis. Elles ne sont jamais publiées. <a href="/mentions-legales#donnees">Données et droits</a></span></label>
      </fieldset>
      {etat === "erreur" ? <RetourFormulaire className="form-note form-error" role="alert">L’envoi n’a pas abouti. Réessayez dans un instant, ou répondez <a href={whatsapp} target="_blank" rel="noopener noreferrer">par WhatsApp</a>.</RetourFormulaire> : null}
      <div className="section-actions" style={{ justifyContent: "flex-start", marginTop: 8 }}>
        <button className="button primary" disabled={etat === "envoi"} type="submit">{etat === "envoi" ? "Envoi…" : "Envoyer ma réponse"} <span aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}
