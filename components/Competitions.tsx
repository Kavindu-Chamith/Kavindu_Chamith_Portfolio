import { CodeXml } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ExpandableGrid from '@/components/ui/ExpandableGrid';
import { CompactCard, DemoBadge, Details, EntryDate, ExternalLink, Gallery, Tags } from '@/components/ui/PortfolioContent';
import type { Competition } from '@/types/portfolio';

export default function Competitions({ competitions, index }: { competitions: Competition[]; index: string }) {
  return (
    <>
      <SectionHeading index={index} eyebrow="Competitions" title="Challenges &" highlight="competitions" />
      <ExpandableGrid items={competitions} label="Competitions">
        {event => (
          <CompactCard item={event} title={event.name} icon={CodeXml} photo={event.photos[0]}
            description={event.projectDescription}
            meta={<span className="chip border-accent/30 bg-accent/10 text-accent2">{event.status}</span>}>
            <Details title={event.name}>
              {event.demo && <DemoBadge />}
              <p className="text-accent2">{event.status} · <EntryDate date={event.date} /></p>
              <p>{event.organizer}</p>
              <h3 className="font-display text-xl font-medium">{event.projectTitle}</h3>
              <p className="text-muted">{event.projectDescription}</p>
              <Tags items={event.technologies} />
              <div className="border-l-2 border-accent pl-4">
                <p className="font-medium">{event.role} · {event.team}</p>
                <p className="mt-1 text-muted">{event.contribution}</p>
              </div>
              <dl className="space-y-2 text-muted">
                <div><dt className="font-medium text-fg">Outcome</dt><dd>{event.outcome}</dd></div>
                <div><dt className="font-medium text-fg">What I learned</dt><dd>{event.learning}</dd></div>
              </dl>
              <Gallery photos={event.photos.slice(1)} icon={CodeXml} />
              {(event.projectUrl || event.certificateUrl) && (
                <div className="flex flex-wrap gap-5">
                  {event.projectUrl && <ExternalLink href={event.projectUrl}>View project</ExternalLink>}
                  {event.certificateUrl && <ExternalLink href={event.certificateUrl}>View certificate</ExternalLink>}
                </div>
              )}
            </Details>
          </CompactCard>
        )}
      </ExpandableGrid>
    </>
  );
}
