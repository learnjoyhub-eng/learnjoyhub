import type { Metadata } from 'next';
import GKWorkbook from '../../../components/GKWorkbook';
import { COMPUTER_TOPICS } from '../../../utils/computerChapterData';

export const metadata: Metadata = {
  title: 'Computer Quiz: MS Word and Tux Paint (3rd Standard)',
  description:
    'A 3rd Standard computer quiz: MS Word editing, shortcut keys, fonts and formatting, and Tux Paint tools with Magic and Drip. Just tap and drag.',
  alternates: { canonical: '/knowledge/computer' },
};

export default function ComputerPage() {
  return <GKWorkbook topics={COMPUTER_TOPICS} title="💻 Computer" trackName="Computer: Word and Tux Paint" backHref="/knowledge" />;
}
