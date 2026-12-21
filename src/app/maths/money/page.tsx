import type { Metadata } from 'next';
import GKWorkbook from '../../../components/GKWorkbook';
import { MONEY_TOPICS } from '../../../utils/moneyChapterData';

export const metadata: Metadata = {
  title: 'Money Chapter Quiz (3rd Standard)',
  description:
    'A 3rd Standard money quiz: notes and coins, writing money, rupees and paise, adding, subtracting, multiplying and dividing money, bills and shopping.',
  alternates: { canonical: '/maths/money' },
};

export default function MoneyChapterPage() {
  return <GKWorkbook topics={MONEY_TOPICS} title="💰 Money" trackName="Maths: Money Chapter" backHref="/maths" />;
}
