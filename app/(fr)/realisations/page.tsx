import type { Metadata } from "next";
import Link from "@/components/lien";
import Partager from "@/components/partager";
import { PageHeader, SectionHead, Stats } from "@/components/blocks";
import { metaDescription, ogFor } from "@/lib/content";
import { DECISIONS, TYPES, type Decision } from "@/lib/decisions";
import { getIndicateurs } from "@/lib/indicateurs";
import { breadcrumbSchema, jsonLd, webPageSchema } from "@/lib/schema";

/* Nos réalisations (13/12/2026) : la chronologie de ce que l'association a fait depuis sa réactivation, mois par
   mois. Tirée du registre des décisions (lib/decisions.ts) : seules les entrées « décision », « nomination » et
   « publication » y figurent, avec leur source ; les annonces et propositions restent au registre. Les compteurs
   viennent de content/indicateurs.json. Les résultats pour les habitants s'ajouteront quand ils seront confirmés. */

const ROUTE = "/realisations";
const TITRE = "Nos réalisations";
const DESCRIPTION = metaDescription("Ce qu’ADEB LONODJI a fait depuis sa réactivation en septembre 2026, mois par mois : décisions, nominations, publications, chacune avec sa source.");
const RETENUS = new Set(["decision", "nomination", "publication"]);

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE },
  openGraph: { ...ogFor(ROUTE), title: TITRE, description: DESCRIPTION },
};

const mois = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
const jour = (iso: string) => new Date(iso + "T12:00:00Z").toLocaleDateString("fr-FR", { day: "numeric", month: "long" });

export default function Realisations() {
  const c = getIndicateurs().contenu;
  const faits = DECISIONS.filter((d) => RETENUS.has(d.type)).sort((a, b) => b.date.localeCompare(a.date));
  const parMois = new Map<string, Decision[]>();
  for (const d of faits) { const k = d.date.slice(0, 7); parMois.set(k, [...(parMois.get(k) ?? []), d]); }
  const n = (t: string) => faits.filter((d) => d.type === t).length;
  return (
    <main id="main-content" className="hub-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [webPageSchema({ url: ROUTE, name: TITRE, description: DESCRIPTION }), breadcrumbSchema([{ name: "Accueil", url: "/" }, { name: TITRE }], ROUTE)] }) }} />
      <PageHeader
        eyebrow="Association · ce qui est fait"
        title="Ce que nous avons fait,"
        em="mois par mois, avec la preuve."
        lead="Depuis la réunion du bureau exécutif du 18 septembre 2026, chaque décision, chaque nomination et chaque publication de l’association est datée et sourcée. Cette page les réunit, du plus récent au plus ancien. Elle ne montre que ce qui est fait : les annonces et les propositions restent au registre, et les résultats pour les habitants s’ajouteront ici quand ils seront confirmés."
        crumbs={[{ label: TITRE }]}
        pills={[`${faits.length} réalisations datées`, `${n("decision")} décisions`, `${n("nomination")} nominations`, `${n("publication")} publications`]}
      />
      <Stats items={[
        { value: String(c.plaidoyers.publies), label: "plaidoyers publiés", note: "chacun avec ses destinataires et ses sources" },
        { value: `${c.coordinations.pourvues}/${c.coordinations.total}`, label: "thématiques pourvues", note: "chacune confiée à un coordonnateur bénévole" },
        { value: String(c.documentsPdf), label: "documents publiés", note: "dossiers, cahiers, plaidoyers en PDF" },
        { value: String(c.articles), label: "articles au journal", note: "datés, jamais réécrits" },
      ]} />
      {[...parMois.entries()].map(([k, ds]) => (
        <section className="hub-section" id={`mois-${k}`} key={k}>
          <SectionHead eyebrow={`${ds.length} réalisation${ds.length > 1 ? "s" : ""}`} title={mois(ds[0].date)} />
          <ol className="registre">
            {ds.map((d) => (
              <li className="registre-ligne" key={d.id} id={d.id}>
                <div className="registre-tete"><span className="status registre-statut eval-statut--present">{TYPES[d.type].label}</span><time dateTime={d.date}>{d.dateLabel ?? jour(d.date)}</time></div>
                <h3>{d.titre}</h3>
                <p>{d.texte}</p>
                {d.sources.length ? <p className="registre-sources">{d.sources.map((s, i) => <span key={s.href}>{i ? " · " : ""}<Link href={s.href}>{s.label}</Link></span>)}</p> : null}
              </li>
            ))}
          </ol>
        </section>
      ))}
      <section className="hub-section">
        <p className="form-note">Méthode : page calculée depuis le <Link href="/transparence/decisions">registre des décisions</Link>. Ce qui reste à faire est dans le <Link href="/programmes/plan-d-action">plan d’action</Link> ; le suivi des plaidoyers et des engagements dans le <Link href="/impact">tableau de suivi</Link>.</p>
      </section>
      <Partager route={ROUTE} titre={TITRE} texte={DESCRIPTION} />
    </main>
  );
}
