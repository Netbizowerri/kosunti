import ProgrammeDetailView from '../components/ProgrammeDetailView';
import { PROGRAMMES } from '../data/foundationData';

const COMMUNITY_APPROACH = [
  {
    principle: 'Community Engagement',
    detail: 'Understanding the needs and priorities of local communities.',
  },
  {
    principle: 'Collaboration',
    detail: 'Working with relevant stakeholders and development partners.',
  },
  {
    principle: 'Practical Intervention',
    detail:
      'Implementing appropriate programmes based on identified needs and available resources.',
  },
  {
    principle: 'Monitoring and Accountability',
    detail:
      'Documenting activities, monitoring progress and promoting responsible use of resources.',
  },
  {
    principle: 'Sustainability',
    detail: 'Encouraging initiatives that can create lasting benefits.',
  },
];

export default function CommunityDevelopmentPage() {
  const programme = PROGRAMMES.find((p) => p.id === 'community-development')!;

  return (
    <ProgrammeDetailView
      programme={programme}
      additionalSection={
        <div className="border border-[#E2DDD3] bg-[#FFFFFF] p-6 sm:p-8">
          <p className="text-xs font-medium tracking-wider text-[#14532D]">
            Our Approach to Community Development
          </p>
          <h3 className="mt-2 font-serif text-2xl font-semibold text-[#171917]">
            Five Pillars of Sustainable Community Work
          </h3>
          <div className="mt-6 divide-y divide-[#E2DDD3] border-t border-[#E2DDD3]">
            {COMMUNITY_APPROACH.map((item, idx) => (
              <div key={item.principle} className="py-4">
                <p className="font-mono text-xs text-[#14532D]">
                  {String(idx + 1).padStart(2, '0')} · {item.principle}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#4A4E4A]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}
