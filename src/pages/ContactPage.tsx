import Contact from '../components/Contact';
import { PageHero } from '../components/ui';

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="Contact" title="Parlons de vos projets" text="Une question, un projet, une réclamation ? Nos équipes vous répondent." />
      <Contact page />
    </>
  );
}
