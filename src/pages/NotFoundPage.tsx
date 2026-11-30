import React from 'react';
import { Mascot } from '../components/Mascot';
import { ArrowLeft, BookOpen } from 'lucide-react';

interface NotFoundPageProps {
  onNavigate?: (path: string, e?: React.MouseEvent) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  const handleNav = (path: string, e: React.MouseEvent) => {
    if (onNavigate) {
      onNavigate(path, e);
    }
  };

  return (
    <div className="min-h-[60vh] flex items-center justify-center py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full text-center bg-[var(--cream-card)] border border-[var(--cream-border)] rounded-[32px] p-8 sm:p-10 shadow-[var(--shadow-literal-8)]">
        <div className="w-24 h-24 mx-auto mb-6 p-2 rounded-full clay-mascot bg-[var(--cream-card)] flex items-center justify-center">
          <Mascot size={72} mood="sad" />
        </div>

        <span className="text-xs font-bold text-[var(--coral)] block mb-1">
          404 Error
        </span>

        <h1 className="font-serif font-black text-2xl sm:text-3xl text-[var(--espresso)] tracking-tight">
          Page Not Found
        </h1>

        <p className="mt-3 text-sm text-[var(--espresso-muted)] leading-relaxed">
          The page you are looking for is not available or has moved. Explore our dumplings menu or return home.
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href="/"
            onClick={(e) => handleNav('/', e)}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[var(--cream)] border border-[var(--cream-border)] hover:bg-[var(--cream-surface)] text-[var(--espresso)] font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-ui cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Go to Home</span>
          </a>

          <a
            href="/menu/"
            onClick={(e) => handleNav('/menu/', e)}
            className="w-full sm:w-auto px-5 py-3 rounded-xl bg-[var(--golden)] hover:bg-[var(--golden-hover)] text-[var(--espresso)] font-bold text-xs sm:text-sm clay-cta-button flex items-center justify-center gap-2 transition-ui cursor-pointer"
          >
            <BookOpen className="w-4 h-4" />
            <span>View Menu</span>
          </a>
        </div>
      </div>
    </div>
  );
};
