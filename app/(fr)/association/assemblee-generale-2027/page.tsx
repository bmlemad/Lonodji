import type { Metadata } from "next";
import Link from "@/components/lien";
import Partager from "@/components/partager";
import CompteARebours from "@/components/compte-a-rebours";
import ParticipationAgForm from "@/components/participation-ag-form";
import { PageHeader, SectionHead } from "@/components/blocks";
import { ORG, metaDescription, ogFor } from "@/lib/content";
import { DECISIONS } from "@/lib/decisions";
import { BUREAU_18_SEPTEMBRE } from "@/lib/odeb";
import { breadcrumbSchema, jsonLd, organizationId, webPageSchema } from "@/lib/schema";
import "@/app/legacy.css"; // formulaire en .legacy dp-formulaire

/* Assemblée générale de relance du 30 janvier 2027 (page du 20/12/2026). Date : registre, entrée 2026-40 ; lieu et heure : entrée 2026-42. Ce qui
   doit être soumis : phase 3 du chronogramme du 18 septembre 2026 (lib/odeb.ts). Lieu, heure, ordre du jour,
   convocation, projets de textes et modèle de procuration : à publier par le bureau ; la page le dit. */

const ROUTE = "/association/assemblee-generale-2027";
const TITRE = "Assemblée générale de relance — 30 janvier 2027";
const DESCRIPTION = metaDescription("L’assemblée générale de relance d’ADEB LONODJI, samedi 30 janvier 2027 : ce qui y sera soumis, les documents à lire, et le formulaire pour annoncer sa présence ou sa procuration.");
const DATE = "2027-01-30";

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE },
  openGraph: { ...ogFor(ROUTE), title: TITRE, description: DESCRIPTION },
};

export default function AssembleeGenerale() {
  const annonce = DECISIONS.find((d) => d.id === "2026-42");
  const phase3 = BUREAU_18_SEPTEMBRE.chronogramme.find((p) => p.phase.startsWith("Phase 3"));
  const points = (phase3?.actions ?? "").replace(/\.$/, "").split(" ; ").filter((x) => !/^Assemblée générale/i.test(x));
  const evenement = { "@type": "Event", name: "Assemblée générale de relance d’ADEB LONODJI", startDate: `${DATE}T10:30:00+01:00`, endDate: `${DATE}T12:30:00+01:00`, eventStatus: "https://schema.org/EventScheduled", organizer: { "@id": organizationId }, location: { "@type": "Place", name: "CFOD", address: { "@type": "PostalAddress", addressLocality: "N’Djamena", addressCountry: "TD" } } };
  return (
    <main id="main-content" className="hub-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [webPageSchema({ url: ROUTE, name: TITRE, description: DESCRIPTION }), breadcrumbSchema([{ name: "Accueil", url: "/" }, { name: "Association", url: "/association/evenements" }, { name: "Assemblée générale 2027" }], ROUTE), evenement] }) }} />
      <PageHeader
        eyebrow="Association · assemblée générale"
        title="Samedi 30 janvier 2027,"
        em="l’assemblée générale de relance."
        lead="C’est l’assemblée qui doit adopter les nouveaux textes de l’association et engager sa transformation. Chaque membre y a sa voix, au pays comme dans la diaspora. Rendez-vous au CFOD, à N’Djamena, de 10 h 30 à 12 h 30 ; annoncez dès maintenant votre présence ou votre procuration."
        crumbs={[{ label: "Événements", href: "/association/evenements" }, { label: "Assemblée générale 2027" }]}
        pills={["Samedi 30 janvier 2027", "10 h 30 – 12 h 30", "CFOD, N’Djamena", "Ouverte à tous les membres"]}
      />
      <section className="hub-section" id="date">
        <CompteARebours date={DATE} apres="L’assemblée générale s’est tenue le 30 janvier 2027 ; son procès-verbal sera publié ici." />
        <a className="button secondary" href="/agenda/assemblee-generale-2027.ics" download>Ajouter à mon agenda (.ics) <span aria-hidden="true">↓</span></a>
      </section>

      <section className="hub-section" id="ordre-du-jour">
        <SectionHead eyebrow="Ce qui sera soumis" title="Les points attendus," em="selon la feuille de route." text="Tels que les fixe le chronogramme adopté par le bureau exécutif le 18 septembre 2026 (phase 3). L’ordre du jour officiel sera publié avec la convocation." />
        <ol className="registre">{points.map((p) => <li className="registre-ligne" key={p}><h3>{p.charAt(0).toUpperCase() + p.slice(1)}</h3></li>)}</ol>
      </section>

      <section className="hub-section" id="documents">
        <SectionHead eyebrow="À lire avant" title="Les documents," em="publiés et à venir." />
        <div className="link-list">
          <a href="/organisation/compte-rendu-bureau-2026-09-18.pdf" download><small>PDF · publié</small><strong>Compte rendu du bureau du 18 septembre 2026</strong><span>Vision, mission, valeurs, axes et chronogramme de la relance</span></a>
          <a href="/organisation/procuration-ag-2027.pdf" download><small>PDF · à imprimer</small><strong>Modèle de procuration</strong><span>Si vous ne pouvez pas venir : à signer et à confier à un autre membre</span></a>
          <a href="/organisation/architecture-institutionnelle-adeb-lonodji.pdf" download><small>PDF · publié</small><strong>Architecture institutionnelle</strong><span>Six piliers, vingt-deux thématiques, rôles</span></a>
          <Link href="/realisations"><small>Page · publiée</small><strong>Nos réalisations depuis la relance</strong><span>Le bilan, mois par mois, avec les sources</span></Link>
        </div>
        <ul className="liste-a-venir">
          <li><b>Convocation et ordre du jour officiel</b> : à publier par le bureau exécutif (lieu et heure annoncés le 20 décembre 2026).</li>
          <li><b>Projets de statuts et de règlement intérieur</b> : à publier avant l’assemblée, pour que chacun puisse les lire et les commenter.</li>
        </ul>
        {annonce?.suite ? <p className="form-note">Registre des décisions, <Link href={`/transparence/decisions#${annonce.id}`}>entrée {annonce.id}</Link> : « {annonce.suite} »</p> : null}
      </section>

      <section className="hub-section" id="participer">
        <SectionHead eyebrow="Annoncer sa participation" title="Présent, représenté" em="ou empêché ?" text="Votre réponse aide le bureau à prévoir la salle, le quorum et la diffusion en ligne. Elle ne remplace pas la procuration écrite. Une personne par envoi." />
        <div className="legacy dp-formulaire"><ParticipationAgForm whatsapp={ORG.whatsapp} /></div>
        <p className="form-note">Pas encore recensé ? <Link href="/participer/recensement">Faites-vous recenser</Link> : la convocation sera envoyée aux membres recensés.</p>
      </section>
      <Partager route={ROUTE} titre={TITRE} texte={DESCRIPTION} />
    </main>
  );
}
