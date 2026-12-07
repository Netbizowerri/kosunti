import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

export default function PrisonCarePage() {
  const programme = PROGRAMMES.find((p) => p.id === 'prison-care')!;

  return <ProgrammeDetailView programme={programme} />;
}
