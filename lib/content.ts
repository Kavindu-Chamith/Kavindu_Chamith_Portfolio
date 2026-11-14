import { activities } from '@/data/activities';
import { articles } from '@/data/articles';
import { competitions } from '@/data/competitions';
import { demoArticles, demoActivities, demoCompetitions, showDemoContent } from '@/data/demo';

import type { Article, Entry } from '@/types/portfolio';

function selectEntries<T extends Entry>(entries: T[], examples: T[]) {
  const preview = process.env.NODE_ENV === 'development' && showDemoContent && !entries.length;
  return (preview ? examples : entries).filter(item => preview || !item.demo).sort((a, b) =>
    Number(!!b.isFeatured) - Number(!!a.isFeatured)
    || (a.displayOrder ?? Infinity) - (b.displayOrder ?? Infinity)
    || b.date.localeCompare(a.date)
  );
}

export function getPortfolioContent() {
  const normalizeArticle = (article: Article) => ({
    ...article,
    isFeatured: article.isFeatured ?? article.featured,
  });
  return {
    writing: selectEntries(articles.map(normalizeArticle), demoArticles.map(normalizeArticle)),
    activities: selectEntries(activities, demoActivities),
    competitions: selectEntries(competitions, demoCompetitions),
  };
}
