import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

export default function HealthcareSupportPage() {
  const programme = PROGRAMMES.find((p) => p.id === 'healthcare-support')!;

  return (
    <ProgrammeDetailView
      programme={programme}
      additionalSection={
        <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="text-xs font-medium tracking-wider text-[#14532D]">
            Our Commitment
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
            Dignity and Compassion in Healthcare
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
            We believe that no individual should be denied dignity and
            compassion because of financial hardship. Through responsible
            partnerships and humanitarian interventions, we seek to contribute
            to healthier families and stronger communities.
          </p>
        </div>
      }
    />
  );
}
