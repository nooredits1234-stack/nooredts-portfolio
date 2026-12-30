import { useRef, useState } from 'react';
import { Film, Play } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PROJECTS,
  PortfolioProject,
  ProjectCategory,
} from '../data/studioData';
import { Reveal } from './Reveal';

interface PortfolioProps {
  onSelectProject: (project: PortfolioProject) => void;
}

function ProjectCard({
  project,
  onSelect,
}: {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [hovered, setHovered] = useState(false);
const [videoReady, setVideoReady] = useState(false);
  const handleMouseEnter = () => {
    setHovered(true);
    if (videoRef.current && project.videoSrc) {
      videoRef.current.play().catch(() => {});
    }
  };

  const handleMouseLeave = () => {
    setHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  return (
    <article
      className="group flex h-full flex-col overflow-hidden rounded-sm border border-[#F5F0E6]/10 bg-[#141413] transition-all duration-300 hover:border-[#D6B46A]/50"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Large Vertical 9:16 Video Thumbnail / Placeholder Area */}
      <div
        role="button"
        tabIndex={0}
        onClick={() => onSelect(project)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onSelect(project);
          }
        }}
        aria-label={`Open ${project.title} project details`}
        className="relative aspect-[9/16] w-full cursor-pointer overflow-hidden bg-[#0E0E0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#D6B46A]"
      >
        {project.videoSrc ? (
          <>
            <img
              src={
  project.posterSrc
    ? `${import.meta.env.BASE_URL}${project.posterSrc.replace(/^\//, '')}`
    : undefined
}
              alt={`${project.title} — ${project.style}`}
              referrerPolicy="no-referrer"
              loading="lazy"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
            <video
              ref={videoRef} 
              onCanPlay={() => setVideoReady(true)}
              src={project.videoSrc}
              muted
              loop
              playsInline
              preload="none"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                hovered && videoReady ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </>
        ) : (
          /* Luxury Replaceable Video Placeholder for NOIRÉ (never claims fake footage) */
          <div className="relative flex h-full w-full flex-col items-center justify-between bg-gradient-to-b from-[#111B2E] via-[#0E1015] to-[#0B0B0B] p-8 text-center">
            <div className="w-full flex items-center justify-between text-[11px] tracking-[0.18em] text-[#C5CAD2]/75">
              <span>{project.number}</span>
              <span>{project.format}</span>
            </div>

            <div className="flex flex-col items-center">
              {/* Minimalist perfume silhouette mark */}
              <div className="relative mb-6 flex h-32 w-24 items-end justify-center">
                <div className="absolute top-0 h-6 w-9 rounded-t-[2px] border border-[#C5CAD2]/40 bg-gradient-to-b from-[#DDE1E8]/35 to-[#6E7785]/25" />
                <div className="flex h-26 w-22 flex-col items-center justify-center rounded-[2px] border border-[#C5CAD2]/30 bg-gradient-to-br from-[#181C24] via-[#0E1014] to-[#08090C] shadow-[0_18px_45px_rgba(0,0,0,0.8)]">
                  <span className="font-serif-display text-sm tracking-[0.26em] text-[#C5CAD2]/90">
                    NOIRÉ
                  </span>
                  <span className="mt-1 h-px w-8 bg-[#C5CAD2]/35" />
                </div>
              </div>

              <p className="font-serif-display italic text-[17px] text-[#C5CAD2]/90">
                &ldquo;{project.tagline}&rdquo;
              </p>

              <div className="mt-5 flex items-center gap-2 text-[11px] tracking-[0.16em] text-[#C5CAD2]/70">
                <Film className="h-3.5 w-3.5" />
                <span>Replaceable Video Slot</span>
              </div>
              <p className="mt-2 max-w-[200px] text-[12px] leading-relaxed text-[#A7A29A]/85">
                Awaiting final film upload. Click to view brief or preview a local video.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {project.palette.map((swatch) => (
                <span
                  key={swatch.hex}
                  className="h-3 w-3 rounded-full border border-[#F5F0E6]/25"
                  style={{ backgroundColor: swatch.hex }}
                  title={`${swatch.name} (${swatch.hex})`}
                />
              ))}
            </div>
          </div>
        )}

        {/* Scrim for bottom legibility on real posters */}
        {project.videoSrc && (
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0B0B]/85 via-transparent to-[#0B0B0B]/30" />
        )}

        {/* Top-left subtle editorial index */}
        {project.videoSrc && (
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] tracking-[0.18em] text-[#F5F0E6]/90">
            <span className="tabular-nums font-medium">{project.number}</span>
            <span>{project.duration}</span>
          </div>
        )}

        {/* Center Play Affordance (for uploaded commercials) */}
        {project.videoSrc && (
          <div
            className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${
              hovered ? 'opacity-0' : 'opacity-100'
            }`}
          >
            <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#D6B46A]/80 bg-[#0B0B0B]/55 text-[#D6B46A] backdrop-blur-sm transition-transform duration-300 group-hover:scale-110">
              <Play className="h-5 w-5 translate-x-0.5 fill-current" />
            </span>
          </div>
        )}
      </div>

      {/* Card Footer Copy — unboxed metadata, editorial typography */}
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] tracking-[0.06em] text-[#D6B46A]">
          <span>{project.category}</span>
          <span className="text-[#D6B46A]/45" aria-hidden="true">·</span>
          <span className="text-[#A7A29A]">{project.projectType}</span>
        </div>

        <h3 className="mt-3 font-serif-display text-[28px] font-medium leading-tight tracking-[0.02em] text-[#F5F0E6] transition-colors group-hover:text-[#E7CE93]">
          {project.title}
        </h3>

        {project.tagline && (
          <p className="mt-1 font-serif-display italic text-[17px] text-[#F5F0E6]/75">
            &ldquo;{project.tagline}&rdquo;
          </p>
        )}

        <p className="mt-3 flex-1 text-[14px] leading-[1.65] text-[#A7A29A]">
          {project.shortDescription}
        </p>

        {/* Bottom row: palette swatches + Watch Project button */}
        <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#F5F0E6]/10 pt-5">
          <div className="flex items-center gap-1.5" aria-label={`Color palette for ${project.title}`}>
            {project.palette.map((swatch) => (
              <span
                key={swatch.hex}
                className="h-3.5 w-3.5 rounded-full border border-[#F5F0E6]/20"
                style={{ backgroundColor: swatch.hex }}
                title={swatch.name}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => onSelect(project)}
            className="inline-flex items-center gap-2 text-[12px] font-semibold tracking-[0.1em] text-[#F5F0E6] transition-colors hover:text-[#D6B46A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] rounded-sm"
          >
            <span>{project.isPlaceholder ? 'View Concept' : 'Watch Project'}</span>
            <span className="text-[#D6B46A] transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
              →
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}

export function Portfolio({ onSelectProject }: PortfolioProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');

  const filteredProjects =
    activeCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="portfolio"
      className="relative border-t border-[#F5F0E6]/8 bg-[#0B0B0B] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <Reveal className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-4 text-[12px] tracking-[0.2em] text-[#D6B46A]">
              Featured Portfolio
            </div>
            <h2
              className="font-serif-display text-[clamp(2.3rem,4.2vw,3.6rem)] font-medium leading-[1.06] text-[#F5F0E6]"
              style={{ textWrap: 'balance' }}
            >
              Selected Commercial Works.
            </h2>
          </div>

          <p className="max-w-md text-[15px] leading-[1.7] text-[#A7A29A]">
            Independent spec advertisements and concept campaigns directed by NOOR EDITS. Hover any
            film to preview or click to watch in full.
          </p>
        </Reveal>

        {/* Functional Category Filter Tabs */}
        <div
          className="mt-10 flex flex-wrap items-center gap-2 border-b border-[#F5F0E6]/10 pb-4"
          role="tablist"
          aria-label="Filter portfolio by category"
        >
          {PORTFOLIO_CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-[13px] tracking-[0.04em] transition-all duration-200 whitespace-nowrap shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#D6B46A] ${
                  active
                    ? 'bg-[#D6B46A] font-semibold text-[#0B0B0B]'
                    : 'text-[#A7A29A] hover:text-[#F5F0E6] hover:bg-[#171717]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* 6 Project Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, idx) => (
            <Reveal key={project.id} delayMs={(idx % 3) * 70}>
              <ProjectCard project={project} onSelect={onSelectProject} />
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-[13px] text-[#A7A29A]">
          All projects shown are independent spec advertisements and concept campaigns created to
          demonstrate creative direction and AI-powered production.
        </p>
      </div>
    </section>
  );
}
