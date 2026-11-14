import { useState } from 'react';
import { MapPin } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ExpandableGrid from '@/components/ui/ExpandableGrid';
import { CompactCard, DemoBadge, Details, EntryDate, ExternalLink, Gallery } from '@/components/ui/PortfolioContent';
import { categoryLabels, type Activity } from '@/types/portfolio';

export default function Activities({ activities, index }: { activities: Activity[]; index: string }) {
  const [filter, setFilter] = useState('All Activities');
  const filters = new Set(['All Activities']);
  activities.forEach(item => filters.add(categoryLabels[item.category]));
  const visible = activities.filter(item => filter === 'All Activities' || categoryLabels[item.category] === filter);

  return (
    <>
      <SectionHeading index={index} eyebrow="Activities" title="Beyond the" highlight="classroom" />
      <div role="group" aria-label="Filter activities" className="mb-8 flex flex-wrap justify-center gap-2">
        {Array.from(filters, label => (
          <button key={label} type="button" aria-pressed={filter === label} onClick={() => setFilter(label)}
            className="glass-pill rounded-full px-4 py-3 text-sm text-muted transition-colors duration-300 hover:text-fg aria-pressed:border-accent/50 aria-pressed:bg-accent/10 aria-pressed:text-fg">
            {label}
          </button>
        ))}
      </div>
      <ExpandableGrid key={filter} items={visible} label="Activities">
        {item => (
          <CompactCard item={item} title={item.title} photo={item.cover} icon={MapPin}
            description={item.description} meta={<span className="text-accent2">{item.category}</span>}>
            <Details title={item.title}>
              {item.demo && <DemoBadge />}
              <p className="text-accent2">{item.category} · <EntryDate date={item.date} /></p>
              <p className="font-medium">{item.organization} · {item.location}</p>
              <p className="text-muted">{item.description}</p>
              {item.outcomes.length > 0 && (
                <>
                  <h3 className="font-semibold">What I learned</h3>
                  <ul className="list-disc space-y-1 pl-5 text-muted marker:text-accent2">
                    {item.outcomes.map(outcome => <li key={outcome}>{outcome}</li>)}
                  </ul>
                </>
              )}
              <Gallery photos={item.gallery} icon={MapPin} />
              {item.url && <ExternalLink href={item.url}>Event details</ExternalLink>}
            </Details>
          </CompactCard>
        )}
      </ExpandableGrid>
    </>
  );
}
