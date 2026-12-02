import Ambitions from '../components/Ambitions';
import Engagement from '../components/Engagement';
import { PageHero } from '../components/ui';

export default function AmbitionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Nos ambitions"
        title="Cap 2027 : un champion bancaire de l’UEMOA"
        text="Le plan à moyen terme 2024 – 2027 fixe une trajectoire claire : grandir, se transformer et rester utile à l’économie réelle."
      />
      <Ambitions page />
      <Engagement />
    </>
  );
}
