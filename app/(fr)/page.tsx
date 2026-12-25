import architecture from "@/content/architecture.json";
import type { Metadata } from "next";
import Appel from "@/components/appel";
import { alternatesLangues } from "@/lib/langues";
import Link from "@/components/lien";
import { ArticleCard } from "@/components/blocks";
import AccueilIndicateurs from "@/components/accueil-indicateurs";
import AccueilPiliers from "@/components/accueil-piliers";
import CarteAccueil from "@/components/carte-accueil";
import EnCeMoment from "@/components/en-ce-moment";
import { enLettres, filledCount, getIndex, ORG, thematiqueCount } from "@/lib/content";
import { getIndicateurs } from "@/lib/indicateurs";
import { PRIORITAIRES } from "@/lib/organisation";
import { dateFr, etape, getElection, RECENSEMENT_ECHEANCE } from "@/lib/election";
import { getMagazine } from "@/lib/magazine";
import { getPostes } from "@/lib/postes";
import { getTransmissions } from "@/lib/transmissions";
import { apercu } from "@/lib/apercu";

/* Accueil : agir, suivre les actualités, consulter les preuves et retrouver le pays bedjond. */
const idx0 = getIndex();
export const metadata: Metadata = {
  description: `Association de développement local et communautaire au sud du Tchad (Bédjondo, Mandoul Occidental) et réseau de la diaspora tchadienne bedjond depuis 1995 : ${enLettres(idx0.structure.poles.length)} piliers, ${enLettres(thematiqueCount(idx0))} thématiques et ${enLettres(getIndicateurs().contenu.plaidoyers.publies)} dossiers de plaidoyer suivis publiquement.`,
  alternates: { canonical: "/", languages: alternatesLangues("/") },
};

const MOIS_COURTS = ["janv.", "févr.", "mars", "avril", "mai", "juin", "juil.", "août", "sept.", "oct.", "nov.", "déc."];
const jourMois = (iso: string) => { const [, m, j] = iso.split("-").map(Number); return { jour: j === 1 ? "1er" : String(j), mois: MOIS_COURTS[m - 1] }; };
const fr = (n: number) => new Intl.NumberFormat("fr-FR").format(n).replace(/ /g, " ");

export default function Home() {
  const idx = getIndex();
  const total = thematiqueCount(idx);
  const filled = filledCount(idx);
  const indicateurs = getIndicateurs();
  const c = indicateurs.contenu;
  const genereLe = new Date(indicateurs.genere).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  const poles = idx.structure.poles;
  const prio = new Set(PRIORITAIRES.map((p) => p.id));
  const el = getElection();
  const vote = etape("vote");
  const mag = getMagazine().numeros[0];
  const postes = getPostes();
  const tr = getTransmissions();
  const lettres = Object.values(tr).reduce((n, t) => n + t.destinataires.length, 0);
  const envoyees = Object.values(tr).reduce((n, t) => n + t.destinataires.filter((d) => d.statut !== "a-signer").length, 0);
  const dernier = idx.articles[0];
  const etapes = [
    ...["appel", "cloture", "liste", "vote", "resultats"].map((cle) => {
      const e = etape(cle);
      const quoi: Record<string, string> = {
        appel: "Appel à candidatures pour les vice-présidences de pilier",
        cloture: "Clôture des candidatures",
        liste: "Liste des candidats",
        vote: `Vote du collège : ${enLettres(el.poles.length)} vice-présidences`,
        resultats: "Résultats, au registre des décisions",
      };
      return { date: e.date, ...jourMois(e.date), quoi: quoi[cle], href: "/association/election-vice-presidences#calendrier" };
    }),
    // relance de l'association (compte rendu du bureau du 18 septembre 2026, chronogramme indicatif)
    { date: "2026-10-18", ...jourMois("2026-10-18"), quoi: "Fin du recensement des membres", href: "/participer/recensement" },
    { date: "2026-11-17", ...jourMois("2026-11-17"), quoi: "Projets de statuts et de règlement intérieur", href: "/odeb/feuille-de-route#calendrier-bureau" },
    { date: "2027-01-30", ...jourMois("2027-01-30"), quoi: "Assemblée générale de relance · CFOD, N’Djamena, 10 h 30", href: "/association/assemblee-generale-2027" },
    ...(mag ? [{ date: "2027-01-01", jour: "Janv.", mois: "2027", quoi: `Magazine Lonodji n° ${mag.numero + 1}`, href: "/magazine" }] : []),
    { date: "2027-01-02", jour: "Janv.", mois: "2027", quoi: "Débat du mois : quelle gouvernance pour l’association ?", href: "/debats" },
  ].sort((a, b) => a.date.localeCompare(b.date));

  return (
    <main id="main-content" className="accueil accueil-court">
      <section className="acc-hero" aria-labelledby="hero-title">
        <div className="acc-hero-texte">
          <div className="acc-hero-intro">
            <p className="acc-surtitre">ADEB LONODJI · Depuis 1995</p>
            <h1 id="hero-title">Tout le peuple bedjond.<span>Ensemble pour agir.</span></h1>
          </div>
          <div className="acc-hero-suite">
            <p className="acc-hero-lead">ADEB LONODJI est au service de tout le peuple bedjond, au Tchad et dans la diaspora. Nous documentons ses besoins et préservons son patrimoine.</p>
            <div className="acc-hero-actions">
              <Link className="acc-bouton acc-bouton--plein" href="/participer">Participer</Link>
              <Link className="acc-bouton" href="/territoire/besoins">Signaler un besoin</Link>
              <Link className="acc-bouton acc-bouton--texte" href="/impact">Voir les avancées</Link>
            </div>
            <p className="acc-hero-reperes">{architecture.piliers.length}&nbsp;piliers stratégiques · {total}&nbsp;thématiques <Link href="/association/architecture">Notre architecture</Link></p>
          </div>
        </div>
      </section>

      <nav className="acc-raccourcis" aria-label="Explorer l’accueil">
        <a href="#moment-title">Agenda <span aria-hidden="true">↓</span></a>
        <a href="#comptes-title">Réalisé <span aria-hidden="true">↓</span></a>
        <a href="#contribuer-title">Agir <span aria-hidden="true">↓</span></a>
        <a href="#poles-title">Piliers <span aria-hidden="true">↓</span></a>
        <a href="#pays-title">Pays <span aria-hidden="true">↓</span></a>
      </nav>

      <section className="acc-section acc-moment" aria-labelledby="moment-title">
        <div className="acc-tete">
          <h2 id="moment-title">En ce moment</h2>
          <p><Link href="/association/assemblee-generale-2027">Assemblée générale de relance</Link> : samedi 30 janvier 2027, 10 h 30, au CFOD (N’Djamena). <Link href="/debats">Le débat du mois</Link> : un thème de développement à discuter chaque mois de 2027.</p>
        </div>
        <EnCeMoment etapes={etapes} />
        <div className="acc-actualites">
          {dernier ? <div className="acc-derniere"><small>Dernière actualité</small><ArticleCard a={dernier} /><Link className="acc-lien-direct" href="/journal">Tout le journal</Link></div> : null}
          <Link className="acc-postes" href="/participer#postes-ouverts"><small>Contribuer</small><strong>{enLettres(postes.length, true)} postes ouverts</strong><span>Coordonner une thématique, seconder son responsable ou présider un pilier.</span><span className="acc-lien-direct">Voir les missions et candidater</span></Link>
          {mag ? <a className="acc-mag" href={mag.pdf}><img src={apercu(mag.couverture)} alt="" width={800} height={1131} loading="lazy" decoding="async" /><span><small>Magazine · n° {mag.numero}, {mag.periode}</small><strong>Lonodji : {mag.titre}</strong><span>Télécharger le PDF · {mag.pages} pages · {mag.taille}</span>{mag.numero === 1 ? <small className="acc-note-edition">Édition antérieure au référentiel actuel des piliers.</small> : null}</span></a> : null}
        </div>
      </section>

      <section className="acc-section acc-comptes impact" aria-labelledby="comptes-title">
        <div className="acc-tete"><h2 id="comptes-title">Déjà réalisé.</h2><p>Ce que l’association a produit depuis sa réactivation : dossiers, plaidoyers, carte, documents, coordinations. Les résultats pour les habitants s’ajouteront ici quand ils seront confirmés, avec leur date et leur preuve. Relevé du {genereLe}.</p></div>
        <AccueilIndicateurs donnees={indicateurs} />
        <p className="acc-liens acc-liens--clair"><Link href="/realisations">Nos réalisations, mois par mois</Link><Link href="/impact">Consulter le suivi complet et ses sources</Link><Link href="/temoignages">Les témoignages</Link><Link href="/transparence">Notre redevabilité</Link><Link href="/transparence/decisions">Les décisions du bureau</Link></p>
      </section>

      <section className="acc-section acc-agir" aria-labelledby="contribuer-title">
        <div className="acc-fin">
          <div><h2 id="contribuer-title">Agir avec nous.</h2><p>Chacun peut contribuer dès aujourd’hui, au pays comme dans la diaspora.</p><ul className="acc-contribuer"><li><Link href="/participer#adherer">Adhérer · déclarer son intention sans paiement</Link></li><li><Link href="/participer#postes-ouverts">Coordonner ou seconder une thématique</Link></li><li><Link href="/diaspora">Proposer ses compétences</Link></li><li><Link href="/temoignages">Transmettre un récit, une photo, une voix</Link></li><li><Link href="/association/ong-partenaires">Préparer un partenariat</Link></li></ul><p>Une réponse sous quarante-huit heures ouvrées : <Link href="/participer#contact">nous écrire</Link>, <Appel texte="appel" /> ou <a href={ORG.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp</a>.</p></div>
          <div className="acc-don"><h3>Soutenir financièrement</h3><p>La collecte ouvrira avec le compte bancaire au nom de l’association : chaque don recevra alors un reçu numéroté, et l’usage des fonds sera publié. D’ici là, vous pouvez promettre une contribution : elle ne vous engage à rien et nous aide à préparer les premiers projets.</p><Link className="acc-bouton acc-bouton--plein" href="/participer#soutenir">Promettre une contribution</Link><p className="acc-note-edition"><Link href="/transparence/auto-evaluation#finances">Pourquoi la collecte est suspendue</Link></p></div>
        </div>
      </section>

      <section className="acc-section acc-poles" aria-labelledby="poles-title">
        <div className="acc-tete"><h2 id="poles-title">{enLettres(architecture.piliers.length, true)} piliers pour agir.</h2><p>Préserver l’héritage bedjond, améliorer les conditions de vie et préparer l’avenir. {filled} thématiques ont un coordonnateur.</p></div>
        <AccueilPiliers />
        <h3 className="acc-priorites-titre">Nos {enLettres(prio.size)} priorités actives</h3>
        <ul className="acc-priorites">{poles.flatMap((p) => p.items.filter((t) => prio.has(t.id)).map((t) => <li key={t.id}><Link href={`/programmes#${t.id}`}>{t.name}</Link></li>))}</ul>
        <details className="acc-dossiers"><summary>Tous les dossiers de plaidoyer ({idx.plaidoyers.length})</summary><p>{envoyees ? `${envoyees} lettres d’envoi sur ${lettres} sont parties.` : `Les ${lettres} lettres d’envoi sont prêtes et attendent la signature du bureau.`} Chaque envoi et chaque réponse seront datés.</p><ol className="acc-plaidoyers-liste">{idx.plaidoyers.map((p) => <li key={p.id}><Link href={p.href}><small>{p.theme}</small><strong>{p.title}</strong></Link></li>)}</ol></details>
        <p className="acc-liens"><Link href="/programmes">Les {total} thématiques et leurs responsables</Link><Link href="/programmes/fiches-de-mission">Les fiches de mission</Link><Link href="/projets">Les projets et leur statut</Link><Link href="/territoire/propositions-commune">Nos propositions à la commune</Link></p>
      </section>

      <section className="acc-section acc-pays" aria-labelledby="pays-title">
        <div className="acc-tete"><h2 id="pays-title">Notre pays, notre mémoire.</h2><p>Le peuple bedjond, sa langue nangnda et une histoire à transmettre, au pays comme dans la diaspora.</p></div>
        <div className="acc-territoire">
          <div className="acc-carte-cadre"><h3>Retrouver son village</h3><p>{fr(c.carte.localitesNommees)} localités nommées, dans {c.carte.unites} unités.</p><CarteAccueil /><Link className="acc-bouton acc-bouton--plein" href="/villages">Chercher un village</Link></div>
          <div className="acc-memoire"><Link href="/histoire"><strong>L’histoire et les grandes figures</strong><span>Des chefs de canton aux fondateurs de l’association.</span></Link><Link href="/langue"><strong>La langue nangnda</strong><span>Un lexique à écouter et un dictionnaire à enrichir.</span></Link><Link href="/bibliotheque"><strong>La bibliothèque</strong><span>Lire les documents et leurs sources.</span></Link><Link href="/temoignages"><strong>Transmettre un récit, une photo, une voix</strong><span>Votre accord et votre relecture précèdent toute publication.</span></Link><p className="acc-liens"><Link href="/carte">La carte détaillée</Link><Link href="/territoire/gouvernance-locale">Qui décide quoi</Link><Link href="/patrimoine/lieux-sacres">Lieux sacrés et généalogies</Link><Link href="/odeb">Vision 2030</Link></p></div>
        </div>
        <p className="acc-devise">Courage · Discipline · Héritage</p>
      </section>

    </main>
  );
}
