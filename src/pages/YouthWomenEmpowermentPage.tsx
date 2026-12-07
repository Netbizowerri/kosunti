import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

export default function YouthWomenEmpowermentPage() {
  const programme = PROGRAMMES.find(
    (p) => p.id === 'youth-women-empowerment'
  )!;

  return <ProgrammeDetailView programme={programme} />;
}
