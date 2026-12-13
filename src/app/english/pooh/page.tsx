import type { Metadata } from 'next';
import GKWorkbook from '../../../components/GKWorkbook';
import { POOH_ENGLISH_TOPICS } from '../../../utils/poohEnglishData';

export const metadata: Metadata = {
  title: 'Pooh Gets into a Tight Hole: English Quiz (3rd Standard)',
  description:
    'A 3rd Standard English quiz: story comprehension, synonyms, adjectives, many and much, blends and composition. Tap and drag activities with no typing.',
  alternates: { canonical: '/english/pooh' },
};

export default function PoohEnglishPage() {
  return <GKWorkbook topics={POOH_ENGLISH_TOPICS} title="🍯 Pooh Gets into a Tight Hole" trackName="English: Pooh" backHref="/english" />;
}
