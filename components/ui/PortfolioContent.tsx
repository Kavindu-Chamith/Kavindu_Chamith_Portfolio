import Image from 'next/image';
import { ArrowUpRight, X, type LucideIcon } from 'lucide-react';
import { useId, useRef, useState, type ReactNode } from 'react';
import type { Entry, Photo } from '@/types/portfolio';

const dateFormat = new Intl.DateTimeFormat('en-GB', {
  day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
});

export function EntryDate({ date }: { date: string }) {
  return <time dateTime={date}>{dateFormat.format(new Date(date))}</time>;
}

export function DemoBadge() {
  return <span className="chip border-accent/40 text-accent2">Demo</span>;
}

export function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 py-2 text-sm font-semibold text-accent2 transition-colors duration-300 hover:text-fg">
      {children} <ArrowUpRight size={16} aria-hidden />
    </a>
  );
}

export function Tags({ items }: { items: string[] }) {
  return items.length > 0 && (
    <ul className="flex flex-wrap gap-2">
      {items.map(item => <li className="chip" key={item}>{item}</li>)}
    </ul>
  );
}

export function Cover({ photo, icon: Icon }: { photo?: Photo; icon: LucideIcon }) {
  const [failed, setFailed] = useState<string>();
  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-bg/50">
      {photo && failed !== photo.src ? (
        <Image src={photo.src} alt={photo.alt} fill loading="lazy" onError={() => setFailed(photo.src)}
          sizes="(min-width: 1024px) 40vw, 100vw"
          className="object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]" />
      ) : (
        <>
          <div aria-hidden className="bg-grid absolute inset-0" />
          <Icon aria-hidden size={44} strokeWidth={1.25} className="text-accent2" />
        </>
      )}
    </div>
  );
}

export function Gallery({ photos, icon }: { photos?: Photo[]; icon: LucideIcon }) {
  if (!photos?.length) return null;
  return (
    <details>
      <summary className="cursor-pointer py-2 text-sm font-medium">More photos ({photos.length})</summary>
      <div className="mt-2 grid gap-3 sm:grid-cols-2">
        {photos.map(photo => <Cover key={photo.src} photo={photo} icon={icon} />)}
      </div>
    </details>
  );
}

interface CardProps {
  item: Entry;
  title: string;
  photo?: Photo;
  icon: LucideIcon;
  meta?: ReactNode;
  description: string;
  children: ReactNode;
}

export function CompactCard({ item, title, photo, icon, meta, description, children }: CardProps) {
  return (
    <article className="glass glass-edge group flex h-full flex-col gap-3 rounded-2xl p-3">
      <div className="relative">
        <Cover photo={photo} icon={icon} />
        <div className="absolute left-2 top-2 flex gap-1">
          {item.demo && <DemoBadge />}
          {item.isFeatured && <span className="chip bg-bg/90 text-fg">Featured</span>}
        </div>
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 px-1">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-muted">
          <EntryDate date={item.date} />
          {meta}
        </div>
        <h3 className="font-display text-lg font-semibold leading-tight">{title}</h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-muted">{description}</p>
        {children}
      </div>
    </article>
  );
}

export function Details({ title, children }: { title: string; children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-auto">
      <button type="button" aria-haspopup="dialog" aria-label={`View Details for ${title}`}
        className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-accent2 transition-colors hover:text-fg"
        onClick={() => {
          setOpen(true);
          dialog.current?.showModal();
        }}>
        View Details <ArrowUpRight size={16} aria-hidden />
      </button>
      <dialog ref={dialog} aria-labelledby={titleId} onClose={() => setOpen(false)}
        className="m-auto max-h-[85dvh] w-[92%] max-w-xl overscroll-contain rounded-3xl border border-[var(--line)] bg-[var(--surface)] text-fg backdrop:bg-black/75">
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--line)] bg-[var(--surface)] p-5">
          <h2 id={titleId} className="font-display !text-xl font-semibold">{title}</h2>
          <button type="button" aria-label="Close details" onClick={() => dialog.current?.close()}
            className="glass-pill grid h-11 w-11 shrink-0 place-items-center rounded-full hover:text-accent2">
            <X size={18} aria-hidden />
          </button>
        </div>
        {open && <div className="space-y-4 p-5 text-sm leading-relaxed">{children}</div>}
      </dialog>
    </div>
  );
}
