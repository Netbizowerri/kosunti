import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

export default function EducationSupportPage() {
  const programme = PROGRAMMES.find((p) => p.id === 'education-support')!;

  return (
    <ProgrammeDetailView
      programme={programme}
      additionalSection={
        <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="text-xs font-medium tracking-wider text-[#14532D]">
            Programme Ethos
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
            Education Creates Opportunity
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
            Education creates opportunity. Opportunity builds confidence.
            Confidence transforms the future. You can support this programme
            through financial donations, educational supplies, corporate
            sponsorship or institutional partnerships.
          </p>
        </div>
      }
    />
  );
}
