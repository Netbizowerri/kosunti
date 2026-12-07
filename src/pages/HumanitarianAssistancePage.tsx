import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

export default function HumanitarianAssistancePage() {
  const programme = PROGRAMMES.find(
    (p) => p.id === 'humanitarian-assistance'
  )!;

  return (
    <ProgrammeDetailView
      programme={programme}
      additionalSection={
        <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="text-xs font-medium tracking-wider text-[#14532D]">
            Our Commitment to Accountability
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
            Responsible Humanitarian Management
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#4A4E4A] sm:text-base">
            We are committed to promoting transparency and responsible
            management of humanitarian resources. We seek to ensure that
            assistance reaches intended beneficiaries through appropriate
            identification, distribution, documentation and monitoring processes.
          </p>
        </div>
      }
    />
  );
}
