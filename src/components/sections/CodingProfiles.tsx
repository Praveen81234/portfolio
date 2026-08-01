import SectionWrapper from '@/components/ui/SectionWrapper';
import SectionHeading from '@/components/ui/SectionHeading';
import LeetCodeCard from './LeetCodeCard';
import GFGCard from './GFGCard';

export default function CodingProfiles() {
  return (
    <SectionWrapper id="coding" className="bg-dark-800/30">
      <div className="max-w-6xl mx-auto px-4">
        <SectionHeading
          title="Coding Profiles"
          subtitle="Live statistics automatically synced from my coding platforms every 24 hours"
          accent="Profiles"
        />

        <div className="grid lg:grid-cols-2 gap-8">
          <LeetCodeCard />
          <GFGCard />
        </div>

        <p className="text-center text-xs text-slate-600 mt-6 font-mono">
          ↻ Data refreshes automatically every 24 hours
        </p>
      </div>
    </SectionWrapper>
  );
}
