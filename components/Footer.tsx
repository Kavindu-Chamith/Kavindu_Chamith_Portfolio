import { ArrowUp } from 'lucide-react';
import Image from 'next/image';
import { profile } from '@/lib/profile';

export default function Footer() {
  return (
    <footer className="px-4 pb-8 md:px-6">
      <div className="glass glass-edge mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 rounded-3xl px-6 py-5 text-sm text-muted sm:flex-row">
        <div className="flex items-center gap-3 text-center sm:text-left">
          <Image
            src={profile.logoMark}
            alt=""
            width={338}
            height={428}
            className="h-6 w-auto shrink-0 object-contain opacity-90"
          />
          <p>© {new Date().getFullYear()} {profile.name}. Built with curiosity, code &amp; a creative eye.</p>
        </div>
        <a href="#main" className="glass-pill inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 transition hover:-translate-y-0.5 hover:text-fg">
          Back to top <ArrowUp className="h-4 w-4" />
        </a>
      </div>
    </footer>
  );
}
