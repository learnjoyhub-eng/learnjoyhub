'use client';

import { useRouter } from 'next/navigation';
import { useSettings } from '../hooks/useSettings';
import MathOperationTypeSelector from './MathOperationTypeSelector';

type MathOperation = 'multiplication' | 'division';
type OperationMode = 'tables' | 'problems' | 'chapter';

interface MathsOperationTypeMenuProps {
  operation: MathOperation;
}

const MathsOperationTypeMenu = ({ operation }: MathsOperationTypeMenuProps) => {
  const router = useRouter();
  const { settings } = useSettings();

  const handleSelectMode = (mode: OperationMode) => {
    if (mode === 'tables') {
      router.push(`/maths/tables?from=${operation}`);
    } else {
      router.push(`/maths/${operation}/${mode}`);
    }
  };

  return (
    <MathOperationTypeSelector
      operation={operation}
      onSelectMode={handleSelectMode}
      showChapter={operation === 'division' && settings.grade === 'grade3'}
      onBack={() => router.push('/maths')}
    />
  );
};

export default MathsOperationTypeMenu;
