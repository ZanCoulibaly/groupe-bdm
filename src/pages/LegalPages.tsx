import type { ReactNode } from 'react';
import { Link } from 'react-router';
import { PageHero } from '../components/ui';
import { contact } from '../data/content';

// Pages légales : modèles à faire valider et compléter par le service juridique du Groupe.
// Les mentions entre crochets [ … ] sont à remplacer.

function LegalPage({ eyebrow, title, children }: { eyebrow: string; title: string; children: ReactNode }) {
  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} />
      <section className="py-20">
        <div className="mx-auto max-w-3xl space-y-10 px-6 text-muted lg:px-8 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:text-bdm-night [&_p+p]:mt-3">
          <p className="rounded-xl bg-[#FFF6D6] px-4 py-3 text-sm font-semibold text-[#6B5200]">
            Contenu provisoire : à compléter et à faire valider par le service juridique du Groupe BDM.
          </p>
          {children}
        </div>
      </section>
    </>
  );
}

export function MentionsLegalesPage() {
  return (
    <LegalPage eyebrow="Mentions légales" title="Mentions légales">
      <div>
        <h2>Éditeur du site</h2>
        <p>{contact.legalName} (BDM-SA), société anonyme au capital de {contact.capital}.</p>
        <p>Siège social : {contact.address}.</p>
        <p>RCCM : {contact.rccm} · Agrément bancaire : [numéro].</p>
        <p>Tél. : {contact.phone} · E-mail : {contact.email}</p>
        <p>Directeur de la publication : [nom et fonction].</p>
      </div>
      <div>
        <h2>Hébergement</h2>
        <p>Site hébergé par GitHub Pages — GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. [À mettre à jour en cas de changement d’hébergeur.]</p>
      </div>
      <div>
        <h2>Autorité de contrôle</h2>
        <p>[Autorité de supervision bancaire compétente et coordonnées].</p>
      </div>
      <div>
        <h2>Propriété intellectuelle</h2>
        <p>Les contenus de ce site (textes, logos, visuels) sont la propriété du Groupe BDM, sauf mention contraire. Toute reproduction sans autorisation préalable est interdite.</p>
      </div>
      <div>
        <h2>Informations non contractuelles</h2>
        <p>Les informations publiées sur ce site sont fournies à titre indicatif et ne constituent pas une offre commerciale. Les chiffres présentés proviennent de sources publiques et peuvent faire l’objet de mises à jour.</p>
      </div>
    </LegalPage>
  );
}

export function ConfidentialitePage() {
  return (
    <LegalPage eyebrow="Confidentialité" title="Politique de confidentialité">
      <div>
        <h2>Données collectées</h2>
        <p>Le formulaire de contact recueille votre nom, votre adresse e-mail, votre pays et votre message, uniquement pour traiter votre demande.</p>
        <p>En l’état, ce site ne stocke aucune donnée : le formulaire ouvre votre messagerie avec le message pré-rempli.</p>
      </div>
      <div>
        <h2>Durée de conservation</h2>
        <p>[Durée de conservation des demandes reçues].</p>
      </div>
      <div>
        <h2>Cookies</h2>
        <p>Ce site n’utilise pas de cookies de suivi. [À mettre à jour si un outil de mesure d’audience est ajouté.]</p>
      </div>
      <div>
        <h2>Vos droits</h2>
        <p>Conformément à la réglementation applicable en matière de protection des données personnelles, vous disposez d’un droit d’accès, de rectification et de suppression de vos données. Pour l’exercer, <Link to="/contact" className="text-bdm-blue underline underline-offset-4">contactez-nous</Link>.</p>
        <p>Autorité de protection des données compétente : [nom et coordonnées].</p>
      </div>
    </LegalPage>
  );
}

export function AccessibilitePage() {
  return (
    <LegalPage eyebrow="Accessibilité" title="Déclaration d’accessibilité">
      <div>
        <h2>Notre engagement</h2>
        <p>Le Groupe BDM souhaite rendre son site accessible au plus grand nombre, quels que soient le matériel, le logiciel ou les capacités de chacun.</p>
      </div>
      <div>
        <h2>Mesures en place</h2>
        <p>Navigation au clavier et lien d’accès direct au contenu, textes alternatifs, contrastes renforcés, respect du réglage « réduire les animations » du système (le globe 3D est alors affiché fixe).</p>
      </div>
      <div>
        <h2>Signaler un problème</h2>
        <p>Si vous rencontrez une difficulté pour accéder à un contenu, <Link to="/contact" className="text-bdm-blue underline underline-offset-4">écrivez-nous</Link> : nous vous proposerons une alternative.</p>
      </div>
    </LegalPage>
  );
}
