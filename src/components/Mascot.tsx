import React from 'react';

interface MascotProps {
  size?: number | string;
  mood?: 'happy' | 'sad' | 'chef' | 'winking';
  className?: string;
  ariaLabel?: string;
}

/**
 * Smiling Golden Dumpling Mascot - Claymorphic 3D Restyle
 * Soft, puffy clay shape with gentle inner highlights and soft shadows.
 */
export const Mascot: React.FC<MascotProps> = ({
  size = 48,
  mood = 'happy',
  className = '',
  ariaLabel = 'The Dumpling Spot Mascot',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block shrink-0 transition-transform duration-300 ${className}`}
      role="img"
      aria-label={ariaLabel}
    >
      <defs>
        {/* Clay Dough Gradient (Golden warmth with soft 3D illumination) */}
        <radialGradient id="clayDough" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="var(--color-mascot-gold-light)" />
          <stop offset="45%" stopColor="var(--golden)" />
          <stop offset="100%" stopColor="var(--color-mascot-gold-deep)" />
        </radialGradient>

        {/* Outer Clay Circle Gradient */}
        <radialGradient id="clayBase" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="var(--color-mascot-cream-light)" />
          <stop offset="70%" stopColor="var(--cream)" />
          <stop offset="100%" stopColor="var(--color-mascot-cream-deep)" />
        </radialGradient>

        {/* Soft Drop Shadow Filter for Clay Feel */}
        <filter id="clayShadow" x="-10%" y="-10%" width="125%" height="125%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="var(--espresso)" floodOpacity="0.14" />
        </filter>

        {/* Inner Highlight for Puffy Cheeks */}
        <radialGradient id="clayCheek" cx="40%" cy="35%" r="60%">
          <stop offset="0%" stopColor="var(--color-mascot-coral-light)" />
          <stop offset="100%" stopColor="var(--coral)" />
        </radialGradient>
      </defs>

      {/* Outer Clay Circle Background */}
      <circle
        cx="50"
        cy="50"
        r="47"
        fill="url(#clayBase)"
        stroke="var(--cream-border)"
        strokeWidth="1.5"
        filter="url(#clayShadow)"
      />

      {/* Steam wisps when happy or chef */}
      {(mood === 'happy' || mood === 'chef' || mood === 'winking') && (
        <g stroke="var(--golden)" strokeWidth="2.5" strokeLinecap="round" opacity="0.85">
          <path d="M42 16 C 40 11, 44 9, 42 5" />
          <path d="M50 14 C 48 9, 52 7, 50 3" />
          <path d="M58 16 C 56 11, 60 9, 58 5" />
        </g>
      )}

      {/* Chef Hat if chef mood */}
      {mood === 'chef' && (
        <g fill="var(--color-mascot-white)" stroke="var(--espresso)" strokeWidth="2">
          <path d="M40 24 C 38 18, 48 16, 50 20 C 52 16, 62 18, 60 24 Z" />
          <rect x="41" y="23" width="18" height="5" rx="1.5" fill="var(--coral)" stroke="var(--espresso)" strokeWidth="1.5" />
        </g>
      )}

      {/* Puffy 3D Clay Dumpling Body */}
      <path
        d="M22 62 C 22 82, 78 82, 78 62 C 78 40, 66 32, 50 32 C 34 32, 22 40, 22 62 Z"
        fill="url(#clayDough)"
        stroke="var(--espresso)"
        strokeWidth="3.2"
        strokeLinejoin="round"
        filter="url(#clayShadow)"
      />

      {/* Puffy Clay Upper Specular Highlight (Soft White Arc) */}
      <path
        d="M32 40 C 38 35, 62 35, 68 40"
        stroke="var(--color-white)"
        strokeWidth="2.5"
        strokeLinecap="round"
        opacity="0.55"
        fill="none"
      />

      {/* Dumpling Pleat Folds at the top crest */}
      <path
        d="M32 37 C 36 44, 40 44, 42 37 M44 35 C 48 43, 52 43, 54 35 M56 36 C 60 44, 64 44, 66 38"
        stroke="var(--espresso)"
        strokeWidth="2.8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Eyes and Mouth based on mood */}
      {mood === 'happy' && (
        <>
          {/* Happy Arched Eyes */}
          <path
            d="M37 54 C 39 50, 43 50, 45 54"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M55 54 C 57 50, 61 50, 63 54"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Sweet Smile */}
          <path
            d="M44 62 C 47 67, 53 67, 56 62"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {mood === 'winking' && (
        <>
          {/* Open Eye with specular reflection */}
          <circle cx="41" cy="53" r="3" fill="var(--espresso)" />
          <circle cx="40" cy="52" r="1" fill="var(--color-white)" />
          {/* Winking Eye */}
          <path
            d="M55 54 C 57 51, 61 51, 63 54"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
          {/* Playful Smile */}
          <path
            d="M44 62 C 48 67, 54 66, 57 61"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {mood === 'chef' && (
        <>
          <circle cx="40" cy="54" r="3" fill="var(--espresso)" />
          <circle cx="39" cy="53" r="1" fill="var(--color-white)" />
          <circle cx="60" cy="54" r="3" fill="var(--espresso)" />
          <circle cx="59" cy="53" r="1" fill="var(--color-white)" />
          <path
            d="M45 63 C 48 68, 52 68, 55 63"
            stroke="var(--espresso)"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {mood === 'sad' && (
        <>
          {/* Sad drooping eyes */}
          <circle cx="39" cy="55" r="3" fill="var(--espresso)" />
          <circle cx="61" cy="55" r="3" fill="var(--espresso)" />
          {/* Gentle glossy teardrop */}
          <path
            d="M34 58 C 32 62, 36 64, 36 61 Z"
            fill="var(--color-mascot-tear)"
          />
          {/* Pouting frown mouth */}
          <path
            d="M44 66 C 47 62, 53 62, 56 66"
            stroke="var(--espresso)"
            strokeWidth="3.5"
            strokeLinecap="round"
            fill="none"
          />
        </>
      )}

      {/* Puffy Clay Rosy Cheeks */}
      <ellipse cx="32" cy="58" rx="4.5" ry="3" fill="url(#clayCheek)" opacity="0.8" />
      <ellipse cx="68" cy="58" rx="4.5" ry="3" fill="url(#clayCheek)" opacity="0.8" />
    </svg>
  );
};

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

/**
 * Brand Logo component:
 * Cream circle with claymorphic puffy mascot and dark brown serif wordmark.
 */
export const Logo: React.FC<LogoProps> = ({ className = '', showWordmark = true }) => {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* Puffy Clay Circle with Mascot */}
      <div className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-[var(--cream-card)] clay-mascot flex items-center justify-center p-1 shrink-0 transition-transform hover:translate-y-[-2px]">
        <Mascot size="100%" mood="happy" />
      </div>

      {showWordmark && (
        <div className="flex flex-col">
          <span className="font-serif font-black tracking-tight text-[var(--espresso)] text-base md:text-lg leading-tight">
            The Dumpling Spot
          </span>
          <span className="text-[10px] md:text-[11px] font-medium tracking-wide text-[var(--espresso-muted)] -mt-0.5">
            Delivery all over Karachi
          </span>
        </div>
      )}
    </div>
  );
};

interface ImageWithPlaceholderProps {
  src?: string;
  alt: string;
  aspectRatio?: '1:1' | '4:3' | '16:9';
  className?: string;
  itemTitle?: string;
  loading?: 'eager' | 'lazy';
  fetchPriority?: 'high' | 'low' | 'auto';
}

/**
 * Image container with smooth fallback:
 * If path is empty ("") or fails to load, gracefully renders an elegant
 * warm-tinted surface with the smiling mascot and title.
 */
export const ImageWithPlaceholder: React.FC<ImageWithPlaceholderProps> = ({
  src,
  alt,
  aspectRatio = '1:1',
  className = '',
  itemTitle,
  loading = 'lazy',
  fetchPriority,
}) => {
  const [hasError, setHasError] = React.useState(false);
  const [isLoaded, setIsLoaded] = React.useState(false);

  const aspectClass =
    aspectRatio === '16:9'
      ? 'aspect-[16/9]'
      : aspectRatio === '4:3'
      ? 'aspect-[4/3]'
      : 'aspect-square';

  // If no source path was given or loading failed, render warm placeholder
  if (!src || src.trim() === '' || hasError) {
    return (
      <div
        className={`w-full ${aspectClass} bg-[var(--cream-surface)] border border-[var(--cream-border)] rounded-[22px] flex flex-col items-center justify-center p-3 text-center transition-ui duration-300 hover:shadow-sm ${className}`}
        role="img"
        aria-label={alt || itemTitle || 'The Dumpling Spot Item'}
      >
        <div className="p-1 rounded-full clay-mascot bg-[var(--cream-card)] mb-1">
          <Mascot size={46} mood="happy" />
        </div>
        <span className="mt-1 text-xs font-semibold text-[var(--espresso)] line-clamp-1">
          {itemTitle || 'Fresh Dumplings'}
        </span>
        <span className="text-[10px] text-[var(--espresso-muted)]">
          Handcrafted Daily
        </span>
      </div>
    );
  }

  return (
    <div className={`relative w-full ${aspectClass} overflow-hidden rounded-[22px] bg-[var(--color-literal-f4e3cd)] ${className}`}>
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--color-literal-f4e3cd)] animate-pulse">
          <Mascot size={36} mood="happy" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        width={aspectRatio === '16:9' ? 960 : aspectRatio === '4:3' ? 800 : 640}
        height={aspectRatio === '16:9' ? 540 : aspectRatio === '4:3' ? 600 : 640}
        referrerPolicy="no-referrer"
        loading={loading}
        fetchPriority={fetchPriority}
        onLoad={() => setIsLoaded(true)}
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover rounded-[22px] transition-ui duration-300 hover:translate-y-[-2px] hover:shadow-sm ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
};
