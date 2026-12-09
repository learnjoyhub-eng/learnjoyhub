import type { Metadata } from 'next';
import GKWorkbook from '../../../components/GKWorkbook';

export const metadata: Metadata = {
  title: 'GK Workbook Quiz (3rd Standard)',
  description:
    'A colourful 3rd Standard General Knowledge quiz: the human body, inventors, reference books, tribes of the world, odd one out, and cartoons and films — with tap answers, drag-and-drop matching, sorting and ABC order.',
  alternates: { canonical: '/knowledge/gk-workbook' },
};

export default function GKWorkbookPage() {
  return <GKWorkbook />;
}
