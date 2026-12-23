import type { Metadata } from "next";
import Link from "@/components/lien";
import Partager from "@/components/partager";
import ContributionDebatForm from "@/components/contribution-debat-form";
import DebatEnCours from "@/components/debat-en-cours";
import { PageHeader, SectionHead } from "@/components/blocks";
import { ORG, getIndex, metaDescription, ogFor } from "@/lib/content";
import { breadcrumbSchema, jsonLd, webPageSchema } from "@/lib/schema";
import data from "@/content/debats.json";
import "@/app/legacy.css"; // formulaire en .legacy dp-formulaire

/* Le débat du mois (23/12/2026) : un thème de développement par mois, tiré des vingt-deux thématiques
   (content/debats.json). L'animateur est la coordination de la thématique, lue dans content/index.json : rien
   n'est écrit en dur. Les plaidoyers liés viennent du même index. */

const ROUTE = "/debats";
const TITRE = "Le débat du mois";
const DESCRIPTION = metaDescription("Chaque mois, un thème de développement de Bédjondo mis en débat : une question, trois pistes, les données publiées, et votre avis, au pays comme dans la diaspora.");
const MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août", "septembre", "octobre", "novembre", "décembre"];
const libelleMois = (m: string) => { const [a, n] = m.split("-"); return `${MOIS[Number(n) - 1]} ${a}`; };

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE },
  openGraph: { ...ogFor(ROUTE), title: TITRE, description: DESCRIPTION },
};

export default function Debats() {
  const idx = getIndex();
  const themes = new Map(idx.structure.poles.flatMap((p) => p.items.map((i) => [i.number, { ...i, pilier: `${p.roman} · ${p.name}` }] as const)));
  const plaidoyers = new Map(idx.plaidoyers.map((p) => [p.id, p]));
  const debats = data.debats.map((d) => ({ ...d, t: themes.get(d.theme), p: d.plaidoyer ? plaidoyers.get(d.plaidoyer) : undefined }));
  for (const d of debats) if (!d.t) throw new Error(`debats.json : thématique ${d.theme} inconnue`);
  return (
    <main id="main-content" className="hub-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [webPageSchema({ url: ROUTE, name: TITRE, description: DESCRIPTION }), breadcrumbSchema([{ name: "Accueil", url: "/" }, { name: TITRE }], ROUTE)] }) }} />
      <DebatEnCours />
      <PageHeader
        eyebrow="Participer · un thème par mois"
        title="Chaque mois,"
        em="un thème de développement à débattre."
        lead={data.principe}
        crumbs={[{ label: "Participer", href: "/participer" }, { label: TITRE }]}
        pills={[`${debats.length} thèmes en ${debats.length} mois`, `de ${libelleMois(debats[0].mois)} à ${libelleMois(debats[debats.length - 1].mois)}`, "dans le groupe WhatsApp et ici"]}
      />
      <section className="hub-section" id="programme">
        <SectionHead eyebrow="Le programme" title="Douze thèmes," em="douze mois." text="Chaque débat est animé par la coordination de la thématique concernée ; sa synthèse paraît au journal le mois suivant." />
        <ol className="debats">
          {debats.map((d) => (
            <li className="debat" id={`debat-${d.mois}`} key={d.mois}>
              <div className="debat-tete"><span className="debat-mois">{libelleMois(d.mois)}</span><span className="debat-badge" /></div>
              <h3>{d.titre}</h3>
              <p className="debat-question">{d.question}</p>
              <ul className="debat-pistes">{d.pistes.map((x) => <li key={x}>{x}</li>)}</ul>
              <p className="debat-meta">
                Thématique {d.t!.number}, {d.t!.name} · pilier {d.t!.pilier}<br />
                Animation : {d.t!.filled && d.t!.coordinator ? d.t!.coordinator : "coordination à pourvoir, par le bureau en attendant"}
                {d.p ? <><br />À lire avant : <Link href={d.p.href}>{d.p.title}</Link></> : null}
                {"lien" in d && d.lien ? <><br />Voir aussi : <Link href={d.lien.href}>{d.lien.label}</Link></> : null}
              </p>
            </li>
          ))}
        </ol>
      </section>
      <section className="hub-section" id="donner-son-avis">
        <SectionHead eyebrow="Votre avis" title="Prendre part" em="au débat." text="Dans le groupe WhatsApp de l’association, ou ici si vous préférez écrire tranquillement. Une idée, un constat de terrain, une expérience venue d’ailleurs : tout compte." />
        <div className="legacy dp-formulaire"><ContributionDebatForm mois={debats.map((d) => ({ valeur: d.mois, libelle: `${libelleMois(d.mois)} — ${d.titre}` }))} whatsapp={ORG.whatsapp} /></div>
      </section>
      <Partager route={ROUTE} titre={TITRE} texte={DESCRIPTION} />
    </main>
  );
}
