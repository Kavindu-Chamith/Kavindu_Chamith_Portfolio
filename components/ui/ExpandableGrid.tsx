import { useId, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import type { Entry } from '@/types/portfolio';

const breakpoints = ['(min-width: 640px)', '(min-width: 1024px)', '(min-width: 1280px)'];

function subscribe(update: () => void) {
  const queries = breakpoints.map(query => window.matchMedia(query));
  queries.forEach(query => query.addEventListener('change', update));
  return () => queries.forEach(query => query.removeEventListener('change', update));
}

function initialCount() {
  if (window.matchMedia(breakpoints[2]).matches) return 4;
  if (window.matchMedia(breakpoints[1]).matches) return 3;
  return window.matchMedia(breakpoints[0]).matches ? 4 : 2;
}

interface GridProps<T> {
  items: T[];
  label: string;
  children: (item: T) => ReactNode;
}

export default function ExpandableGrid<T extends Entry>({ items, label, children }: GridProps<T>) {
  const id = useId();
  const grid = useRef<HTMLDivElement>(null);
  const [extra, setExtra] = useState(0);
  const limit = useSyncExternalStore(subscribe, initialCount, () => 2);
  const reduced = useReducedMotion();
  const expanded = extra > 0;
  const count = Math.min(limit + extra, items.length);

  function reveal() {
    setExtra(value => value + 12);
    requestAnimationFrame(() => {
      const next = grid.current?.children[count] as HTMLElement | undefined;
      next?.focus({ preventScroll: true });
    });
  }

  function collapse() {
    setExtra(0);
    const element = grid.current;
    if (element && element.getBoundingClientRect().top < 0) {
      element.scrollIntoView({ block: 'start', behavior: reduced ? 'instant' : 'smooth' });
    }
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div ref={grid} id={id} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {items.slice(0, count).map((item, i) => (
          <motion.div
            key={item.id}
            tabIndex={-1}
            initial={i >= limit && !reduced ? { opacity: 0, y: 10 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduced ? 0 : 0.25 }}
            className="min-w-0 rounded-2xl"
          >
            {children(item)}
          </motion.div>
        ))}
      </div>
      <span className="sr-only" role="status">Showing {count} of {items.length} {label}</span>
      {items.length > limit && (
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          {expanded && count < items.length && (
            <button type="button" className="btn-glass text-sm" aria-controls={id} onClick={reveal}>
              Load more ({count} of {items.length})
            </button>
          )}
          <button type="button" aria-expanded={expanded} aria-controls={id}
            className="btn-glass text-sm" onClick={expanded ? collapse : reveal}>
            {expanded ? 'Show Less' : `View All ${label} (${items.length})`}
            {expanded ? <ChevronUp size={16} aria-hidden /> : <ChevronDown size={16} aria-hidden />}
          </button>
        </div>
      )}
    </div>
  );
}
