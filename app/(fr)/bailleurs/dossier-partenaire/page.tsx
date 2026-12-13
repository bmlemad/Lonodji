import type { Metadata } from "next";
import Link from "@/components/lien";
import Partager from "@/components/partager";
import { PageHeader, SectionHead, Stats } from "@/components/blocks";
import { metaDescription, ogFor } from "@/lib/content";
import { AUTO_EVALUATION, type Etat } from "@/lib/auto-evaluation";
import { breadcrumbSchema, jsonLd, webPageSchema } from "@/lib/schema";

/* Dossier partenaire (13/12/2026) : ce qu'un bailleur ou une administration demande avant de travailler avec une
   association (« due diligence »), en un seul endroit. Partie 1 : les documents déjà publiés, à télécharger.
   Partie 2 : les pièces attendues, avec leur état réel, reprises de l'auto-évaluation (content/auto-evaluation.json,
   blocs identité, gouvernance, finances, intégrité). Rien n'est annoncé comme disponible s'il ne l'est pas. */

const ROUTE = "/bailleurs/dossier-partenaire";
const TITRE = "Dossier partenaire";
const DESCRIPTION = metaDescription("Tout ce qu’un bailleur ou une administration demande avant de travailler avec ADEB LONODJI : documents à télécharger et état réel des pièces attendues (autorisation, statuts, compte, politiques).");
const BLOCS = ["identite", "gouvernance", "finances", "integrite"];
const ETATS: Record<Etat, string> = { present: "Disponible", partiel: "En cours", absent: "À produire" };

const DOCUMENTS = [
  { titre: "Dossier de présentation de l’association", href: "/documents/dossier-presentation-adeb-lonodji-2026.pdf", note: "identité, mission, organisation, territoire" },
  { titre: "Note de synthèse à joindre aux courriers", href: "/notes/note-synthese-bedjondo.pdf", note: "2 pages, les besoins de Bédjondo et nos plaidoyers" },
  { titre: "Compte rendu du bureau exécutif du 18 septembre 2026", href: "/organisation/compte-rendu-bureau-2026-09-18.pdf", note: "réactivation, vision, mission, axes (CR-BE-2026-01)" },
  { titre: "Architecture institutionnelle", href: "/organisation/architecture-institutionnelle-adeb-lonodji.pdf", note: "six piliers, vingt-deux thématiques, rôles" },
  { titre: "Plans annuels et priorités", href: "/organisation/plans-annuels-priorites.pdf", note: "les sept priorités et leurs plans" },
  { titre: "Note à la commune de Bédjondo", href: "/documents/note-commune-bedjondo-2026.pdf", note: "propositions et projets prioritaires" },
];

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE },
  openGraph: { ...ogFor(ROUTE), title: TITRE, description: DESCRIPTION },
};

export default function DossierPartenaire() {
  const blocs = AUTO_EVALUATION.blocs.filter((b) => BLOCS.includes(b.id));
  const criteres = blocs.flatMap((b) => b.criteres);
  const n = (e: string) => criteres.filter((k) => k.etat === e).length;
  return (
    <main id="main-content" className="hub-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [webPageSchema({ url: ROUTE, name: TITRE, description: DESCRIPTION }), breadcrumbSchema([{ name: "Accueil", url: "/" }, { name: "Bailleurs", url: "/bailleurs" }, { name: TITRE }], ROUTE)] }) }} />
      <PageHeader
        eyebrow="Bailleurs · due diligence"
        title="Travailler avec nous :"
        em="le dossier, sans détour."
        lead="Avant toute convention, un bailleur ou une administration vérifie l’identité de l’association, sa gouvernance, ses finances et ses politiques d’intégrité. Voici ce que nous pouvons déjà fournir, à télécharger, et l’état réel de chaque pièce attendue. Ce qui manque est écrit comme tel, avec la date à laquelle le bureau s’est engagé à le produire."
        crumbs={[{ label: "Bailleurs", href: "/bailleurs" }, { label: TITRE }]}
        pills={[`${DOCUMENTS.length} documents à télécharger`, `${n("present")} pièces disponibles`, `${n("partiel")} en cours`, `${n("absent")} à produire`]}
      />
      <Stats items={[
        { value: String(DOCUMENTS.length), label: "documents à télécharger", note: "publiés, datés" },
        { value: String(n("present")), label: "pièces disponibles", note: "vérifiables en ligne" },
        { value: String(n("partiel")), label: "pièces en cours", note: "annoncées ou incomplètes" },
        { value: String(n("absent")), label: "pièces à produire", note: "engagement daté du bureau" },
      ]} />

      <section className="hub-section" id="telecharger">
        <SectionHead eyebrow="À télécharger" title="Les documents" em="déjà publiés." />
        <div className="link-list">
          {DOCUMENTS.map((d) => <a key={d.href} href={d.href} download><small>PDF</small><strong>{d.titre}</strong><span>{d.note}</span></a>)}
        </div>
      </section>

      {blocs.map((b) => (
        <section className="hub-section" id={b.id} key={b.id}>
          <SectionHead eyebrow={`${b.criteres.length} pièces`} title={b.titre} />
          <ol className="registre">
            {b.criteres.map((k) => (
              <li className={`registre-ligne registre-ligne--eval-${k.etat}`} key={k.critere}>
                <div className="registre-tete"><span className={`status registre-statut eval-statut--${k.etat}`}>{ETATS[k.etat as Etat]}</span></div>
                <h3>{k.critere}</h3>
                <p>{k.preuve}</p>
                <p className="registre-sources"><Link href={k.href}>Voir la page</Link></p>
              </li>
            ))}
          </ol>
        </section>
      ))}

      <section className="hub-section" id="engagements">
        <SectionHead eyebrow="Ce que le bureau s’est engagé à produire" title="Les pièces manquantes," em="avec leur échéance." />
        <ol className="registre">
          {AUTO_EVALUATION.suites.map((s) => (
            <li className="registre-ligne" key={s.id}>
              <h3>{s.quoi}</h3>
              <p className="registre-suite"><b>Qui :</b> {s.qui} · <b>Quand :</b> {s.quand}</p>
            </li>
          ))}
        </ol>
        <p className="form-note">Les états viennent de l’<Link href="/transparence/auto-evaluation">auto-évaluation</Link> au regard des référentiels des ONG ; ils changent ici dès qu’une pièce est publiée. Pour un échange : <Link href="/participer#contact">nous écrire</Link>. Programmes et guichets : <Link href="/bailleurs">page Bailleurs</Link>.</p>
      </section>
      <Partager route={ROUTE} titre={TITRE} texte={DESCRIPTION} />
    </main>
  );
}
