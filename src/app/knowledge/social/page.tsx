import type { Metadata } from 'next';
import GKWorkbook from '../../../components/GKWorkbook';
import { SOCIAL_STUDIES_TOPICS } from '../../../utils/socialStudiesData';

export const metadata: Metadata = {
  title: 'Social Studies Quiz (3rd Standard)',
  description:
    'A 3rd Standard Social Studies quiz on transport, fuel, communication, timelines and the periods of Indian history. Tap and drag activities with no typing.',
  alternates: { canonical: '/knowledge/social' },
};

export default function SocialStudiesPage() {
  return <GKWorkbook topics={SOCIAL_STUDIES_TOPICS} title="🗺️ Social Studies" trackName="Social Studies" />;
}
