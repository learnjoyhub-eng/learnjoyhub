import type { Metadata } from 'next';
import GKWorkbook from '../../../../components/GKWorkbook';
import { LIGHT_AND_SOUND_TOPICS } from '../../../../utils/lightAndSoundData';

export const metadata: Metadata = {
  title: 'Light and Sound Science Quiz (3rd Standard)',
  description:
    'A 3rd Standard Science quiz on Light and Sound: luminous objects, shadows, pleasant sounds and noise. Choose the best answer, fill in the blanks, true or false, sorting and matching, with no typing.',
  alternates: { canonical: '/knowledge/science/light-and-sound' },
};

export default function LightAndSoundPage() {
  return <GKWorkbook topics={LIGHT_AND_SOUND_TOPICS} title="🔦 Light and Sound" trackName="Science: Light and Sound" />;
}
