import type { Metadata } from "next";
import Link from "@/components/lien";
import Partager from "@/components/partager";
import { PageHeader, SectionHead, Stats } from "@/components/blocks";
import { ogFor } from "@/lib/content";
import { alternatesLangues, FR_VERS_EN } from "@/lib/langues";
import { AUTO_EVALUATION, type Etat } from "@/lib/auto-evaluation";
import { breadcrumbSchema, jsonLd, webPageSchema } from "@/lib/schema";
import en from "@/content/auto-evaluation-en.json";

/* English version of /bailleurs/dossier-partenaire (13/12/2026). Statuses come from content/auto-evaluation.json,
   wording from content/auto-evaluation-en.json (matched by block id and position). Documents are in French. */

const ROUTE = "/en/partner-dossier";
const TITRE = "Partner dossier";
const DESCRIPTION = "Everything a donor or an administration asks for before working with ADEB LONODJI: documents to download and the real status of each expected item (authorisation, statutes, bank account, policies).";
const BLOCS = ["identite", "gouvernance", "finances", "integrite"];
const ETATS: Record<Etat, string> = { present: "Available", partiel: "In progress", absent: "To be produced" };
type BlocEn = { titre: string; criteres: string[][] };
const T = en.blocs as Record<string, BlocEn>;
const S = en.suites as Record<string, string[]>;
const DOCUMENTS = [
  { titre: "Presentation dossier of the association", href: "/documents/dossier-presentation-adeb-lonodji-2026.pdf", note: "identity, mission, organisation, territory" },
  { titre: "Summary note to attach to letters", href: "/notes/note-synthese-bedjondo.pdf", note: "2 pages: Bédjondo’s needs and our advocacy" },
  { titre: "Executive board minutes, 18 September 2026", href: "/organisation/compte-rendu-bureau-2026-09-18.pdf", note: "relaunch, vision, mission, strategic axes" },
  { titre: "Institutional architecture", href: "/organisation/architecture-institutionnelle-adeb-lonodji.pdf", note: "six pillars, twenty-two themes, roles" },
  { titre: "Annual plans and priorities", href: "/organisation/plans-annuels-priorites.pdf", note: "the seven priorities and their plans" },
  { titre: "Note to the commune of Bédjondo", href: "/documents/note-commune-bedjondo-2026.pdf", note: "proposals and priority projects" },
];
const lien = (href: string) => { const e = FR_VERS_EN[href.split("#")[0]]; return e ? { href: e, fr: false } : { href, fr: true }; };

export const metadata: Metadata = {
  title: TITRE,
  description: DESCRIPTION,
  alternates: { canonical: ROUTE, languages: alternatesLangues(ROUTE) },
  openGraph: { ...ogFor(ROUTE, "en"), title: TITRE, description: DESCRIPTION },
};

export default function PartnerDossier() {
  const blocs = AUTO_EVALUATION.blocs.filter((b) => BLOCS.includes(b.id));
  const criteres = blocs.flatMap((b) => b.criteres);
  const n = (e: string) => criteres.filter((k) => k.etat === e).length;
  return (
    <main id="main-content" className="hub-page" lang="en">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({ "@context": "https://schema.org", "@graph": [webPageSchema({ url: ROUTE, name: TITRE, description: DESCRIPTION }), breadcrumbSchema([{ name: "Home", url: "/en/index" }, { name: "Donors", url: "/en/donors" }, { name: TITRE }], ROUTE)] }) }} />
      <PageHeader
        eyebrow="Donors · due diligence · in English"
        title="Working with us:"
        em="the dossier, plainly."
        lead="Before any agreement, a donor or an administration checks an association’s identity, governance, finances and integrity policies. Here is what we can already provide, to download (in French), and the real status of each expected item. What is missing is stated as such, with the date by which the board has committed to produce it."
        crumbs={[{ label: "Donors", href: "/en/donors" }, { label: TITRE }]}
        lang="en"
        pills={[`${DOCUMENTS.length} documents to download`, `${n("present")} available`, `${n("partiel")} in progress`, `${n("absent")} to be produced`]}
      />
      <Stats items={[
        { value: String(DOCUMENTS.length), label: "documents to download", note: "published, dated, in French" },
        { value: String(n("present")), label: "items available", note: "verifiable online" },
        { value: String(n("partiel")), label: "items in progress", note: "announced or incomplete" },
        { value: String(n("absent")), label: "items to be produced", note: "dated board commitment" },
      ]} />
      <section className="hub-section" id="download">
        <SectionHead eyebrow="To download" title="Documents" em="already published." />
        <div className="link-list">{DOCUMENTS.map((d) => <a key={d.href} href={d.href} download hrefLang="fr"><small>PDF · in French</small><strong>{d.titre}</strong><span>{d.note}</span></a>)}</div>
      </section>
      {blocs.map((b) => {
        const t = T[b.id];
        if (!t || t.criteres.length !== b.criteres.length) throw new Error(`auto-evaluation-en.json : bloc ${b.id} absent ou incomplet`);
        return (
          <section className="hub-section" id={b.id} key={b.id}>
            <SectionHead eyebrow={`${b.criteres.length} items`} title={t.titre} />
            <ol className="registre">
              {b.criteres.map((k, i) => { const l = lien(k.href); return (
                <li className={`registre-ligne registre-ligne--eval-${k.etat}`} key={k.critere}>
                  <div className="registre-tete"><span className={`status registre-statut eval-statut--${k.etat}`}>{ETATS[k.etat as Etat]}</span></div>
                  <h3>{t.criteres[i][0]}</h3>
                  <p>{t.criteres[i][1]}</p>
                  <p className="registre-sources"><Link href={l.href} hrefLang={l.fr ? "fr" : undefined}>{l.fr ? "See the page (in French)" : "See the page"}</Link></p>
                </li>); })}
            </ol>
          </section>
        );
      })}
      <section className="hub-section" id="commitments">
        <SectionHead eyebrow="What the board has committed to produce" title="Missing items," em="with their deadline." />
        <ol className="registre">{AUTO_EVALUATION.suites.map((s) => { const t = S[s.id]; if (!t) throw new Error(`suite ${s.id}`); return (
          <li className="registre-ligne" key={s.id}><h3>{t[0]}</h3><p className="registre-suite"><b>Who:</b> {t[1]} · <b>When:</b> {t[2]}</p></li>); })}</ol>
        <p className="form-note">Statuses come from our <Link href="/en/self-assessment">self-assessment</Link> against NGO accountability standards and change here as soon as an item is published. To get in touch: <Link href="/en/contact">contact</Link>. Programmes and windows: <Link href="/en/donors">donor programmes in Chad</Link>.</p>
      </section>
      <Partager route={ROUTE} titre={TITRE} texte={DESCRIPTION} />
    </main>
  );
}
