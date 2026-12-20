import type { Metadata } from 'next';
import GKWorkbook from '../../../../components/GKWorkbook';
import { DIVISION_TOPICS } from '../../../../utils/divisionChapterData';

export const metadata: Metadata = {
  title: 'Division Chapter Quiz (3rd Standard)',
  description:
    'A 3rd Standard division quiz: dividend, divisor and quotient, dividing with 1 and 0, repeated subtraction, tables, remainders, checking and story sums.',
  alternates: { canonical: '/maths/division/chapter' },
};

export default function DivisionChapterPage() {
  return <GKWorkbook topics={DIVISION_TOPICS} title="➗ Division" trackName="Maths: Division Chapter" backHref="/maths/division" />;
}
