"use client";

import RetourFormulaire from "@/components/retour-formulaire";
import { useRef, useState } from "react";
import { FORMULAIRES_URL } from "@/lib/formulaires";

/* Contribution au débat du mois (23/12/2026), formulaire « contribution-debat ». La synthèse publiée par la
   coordination ne cite un avis que sans nom, et seulement si la personne l'a accepté. */

export default function ContributionDebatForm({ mois, whatsapp }: { mois: { valeur: string; libelle: string }[]; whatsapp: string }) {
  const [etat, setEtat] = useState<"pret" | "envoi" | "ok" | "erreur">("pret");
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

  if (etat === "ok") return <RetourFormulaire className="form-note form-success" role="status">Merci : votre avis est transmis à la coordination de la thématique, qui en tiendra compte dans la synthèse du mois.</RetourFormulaire>;

  return (
    <form ref={form} action={FORMULAIRES_URL} id="formulaire-contribution-debat" method="POST" name="contribution-debat" onSubmit={envoyer}>
      <input name="form-name" type="hidden" value="contribution-debat" />
      <input autoComplete="off" name="_honey" style={{ display: "none" }} tabIndex={-1} type="text" />
      <fieldset>
        <legend>Votre avis</legend>
        <div className="field">
          <label htmlFor="db-mois">Débat *</label>
          <select defaultValue={mois[0]?.valeur} id="db-mois" name="debat" required>
            {mois.map((m) => <option key={m.valeur} value={m.valeur}>{m.libelle}</option>)}
          </select>
        </div>
        <div className="field"><label htmlFor="db-avis">Ce que vous proposez ou constatez *</label><textarea id="db-avis" name="avis" required rows={5} /></div>
      </fieldset>
      <fieldset>
        <legend>Vous (facultatif)</legend>
        <div className="dp-deux">
          <div className="field"><label htmlFor="db-nom">Nom</label><input autoComplete="name" id="db-nom" name="nom" type="text" /></div>
          <div className="field"><label htmlFor="db-ville">Village, ville ou pays</label><input id="db-ville" name="ville" type="text" /></div>
        </div>
      </fieldset>
      <fieldset>
        <legend>L’accord</legend>
        <label className="check"><input name="citation" type="checkbox" value="oui" /> <span>J’accepte que mon avis soit cité, sans mon nom, dans la synthèse publiée.</span></label>
        <label className="check check--consentement"><input name="consentement" required type="checkbox" value="oui" /> <span>J’accepte que ces informations soient conservées par la coordination de la thématique pour préparer la synthèse, chez notre hébergeur aux États-Unis. Mon nom n’est jamais publié. <a href="/mentions-legales#donnees">Données et droits</a></span></label>
      </fieldset>
      {etat === "erreur" ? <RetourFormulaire className="form-note form-error" role="alert">L’envoi n’a pas abouti. Réessayez dans un instant, ou donnez votre avis <a href={whatsapp} target="_blank" rel="noopener noreferrer">par WhatsApp</a>.</RetourFormulaire> : null}
      <div className="section-actions" style={{ justifyContent: "flex-start", marginTop: 8 }}>
        <button className="button primary" disabled={etat === "envoi"} type="submit">{etat === "envoi" ? "Envoi…" : "Envoyer mon avis"} <span aria-hidden="true">→</span></button>
      </div>
    </form>
  );
}
