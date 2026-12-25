import React from 'react';
import type { ProjectItem } from '../data/projects';

interface ProjectArtworkProps {
  variant: ProjectItem['accentVariant'];
  title: string;
}

const variantStyles: Record<
  ProjectItem['accentVariant'],
  { bg: string; badge: string }
> = {
  lavender: {
    bg: 'from-[#171522] via-[#262038] to-[#39304D]',
    badge: 'E2E & BA',
  },
  blush: {
    bg: 'from-[#1E1B2E] via-[#2C2540] to-[#39304D]',
    badge: 'API Suite',
  },
  plum: {
    bg: 'from-[#171522] via-[#221D33] to-[#39304D]',
    badge: 'Monitoring',
  },
  rose: {
    bg: 'from-[#1B1829] via-[#2A233D] to-[#39304D]',
    badge: 'Web & Mobile',
  },
  lilac: {
    bg: 'from-[#171522] via-[#29223B] to-[#39304D]',
    badge: 'AI + QA',
  },
};

export const ProjectArtwork: React.FC<ProjectArtworkProps> = ({ variant, title }) => {
  const style = variantStyles[variant];

  return (
    <div
      className={`relative w-full h-44 rounded-xl bg-gradient-to-br ${style.bg} overflow-hidden border border-[#786A9B]/35 flex items-center justify-center p-5 select-none`}
      aria-label={`${title} visual illustration`}
    >
      {/* Subtle architectural grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(183,169,209,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(183,169,209,0.22) 1px, transparent 1px)',
          backgroundSize: '20px 20px',
        }}
      />

      {/* Simulated QA System Card */}
      <div className="relative z-10 w-full max-w-[240px] rounded-xl bg-[#171522]/90 border border-[#B7A9D1]/35 p-3.5 transition-transform duration-300 group-hover:-translate-y-1">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#786A9B]/60" />
            <span className="w-2 h-2 rounded-full bg-[#786A9B]" />
            <span className="w-2 h-2 rounded-full bg-[#B7A9D1]" />
          </div>
          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#39304D] text-[#B7A9D1]">
            {style.badge}
          </span>
        </div>

        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#39304D] text-[#B7A9D1] flex items-center justify-center text-[9px] font-mono shrink-0">
              ✓
            </span>
            <div className="h-1.5 rounded-full bg-[#B7A9D1]/40 w-3/4" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#39304D] text-[#B7A9D1] flex items-center justify-center text-[9px] font-mono shrink-0">
              ✓
            </span>
            <div className="h-1.5 rounded-full bg-[#B7A9D1]/30 w-5/6" />
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-[#786A9B]/35 text-[#B7A9D1] flex items-center justify-center text-[9px] font-mono shrink-0">
              •
            </span>
            <div className="h-1.5 rounded-full bg-[#B7A9D1]/20 w-2/3" />
          </div>
        </div>
      </div>
    </div>
  );
};
