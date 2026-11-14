import { BookOpen } from 'lucide-react';
import SectionHeading from '@/components/ui/SectionHeading';
import ExpandableGrid from '@/components/ui/ExpandableGrid';
import { CompactCard, ExternalLink, Tags } from '@/components/ui/PortfolioContent';
import { profile } from '@/lib/profile';
import type { Article } from '@/types/portfolio';

export default function Articles({ articles, index }: { articles: Article[]; index: string }) {
  return (
    <>
      <SectionHeading index={index} eyebrow="Writing" title="Insights &" highlight="technical writing" />
      <ExpandableGrid items={articles} label="Articles">
        {article => (
          <CompactCard item={article} title={article.title} photo={article.cover} icon={BookOpen}
            description={article.description}
            meta={article.readingMinutes ? <span>{article.readingMinutes} min read</span> : null}>
            <Tags items={article.tags?.slice(0, 2) ?? []} />
            <div className="mt-auto">
              <ExternalLink href={article.linkedinUrl}>
                {article.demo ? 'Preview LinkedIn profile' : 'Read on LinkedIn'}
              </ExternalLink>
            </div>
          </CompactCard>
        )}
      </ExpandableGrid>
      <div className="mt-3 text-center"><ExternalLink href={profile.linkedin}>View LinkedIn profile</ExternalLink></div>
    </>
  );
}
