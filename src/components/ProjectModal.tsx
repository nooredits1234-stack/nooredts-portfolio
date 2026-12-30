import { ChangeEvent, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  Pause,
  Play,
  RotateCcw,
  Upload,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { PROJECTS, PortfolioProject } from '../data/studioData';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function ProjectModal({ project, onClose, onSelectProject }: ProjectModalProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [localPreviewUrls, setLocalPreviewUrls] = useState<Record<string, string>>({});

  const currentIndex = project ? PROJECTS.findIndex((p) => p.id === project.id) : -1;
  const activeVideoSrc = project
    ? localPreviewUrls[project.id] || project.videoSrc
    : undefined;

  useEffect(() => {
    if (!project) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && currentIndex !== -1) {
        onSelectProject(PROJECTS[(currentIndex + 1) % PROJECTS.length]);
      } else if (e.key === 'ArrowLeft' && currentIndex !== -1) {
        onSelectProject(PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, currentIndex, onClose, onSelectProject]);

  useEffect(() => {
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  }, [project?.id, activeVideoSrc]);

  if (!project) return null;

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      v.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setIsMuted(v.muted);
  };

  const replayVideo = () => {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().then(() => setIsPlaying(true)).catch(() => {});
  };

  const handleLocalFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setLocalPreviewUrls((prev) => {
      if (prev[project.id]) {
        URL.revokeObjectURL(prev[project.id]);
      }
      return { ...prev, [project.id]: url };
    });
  };

  const goPrev = () => {
    const nextIdx = (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  const goNext = () => {
    const nextIdx = (currentIndex + 1) % PROJECTS.length;
    onSelectProject(PROJECTS[nextIdx]);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0B0B]/92 p-4 sm:p-6 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-sm border border-[#D6B46A]/35 bg-gradient-to-br ${project.accentTheme} shadow-[0_40px_120px_rgba(0,0,0,0.9)] lg:flex-row`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top-right Close */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project viewer"
          className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-[#F5F0E6]/20 bg-[#0B0B0B]/75 text-[#F5F0E6] backdrop-blur-sm transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B46A]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Left: Vertical 9:16 Video Player Stage */}
        <div className="relative flex w-full shrink-0 items-center justify-center bg-[#080808] p-4 sm:p-6 lg:w-[46%]">
          <div className="relative aspect-[9/16] max-h-[60vh] w-full max-w-[360px] overflow-hidden rounded-sm border border-[#F5F0E6]/12 bg-[#0E0E0D] lg:max-h-[78vh]">
            {activeVideoSrc ? (
              <>
                <video
                  ref={videoRef}
                  src={
  activeVideoSrc?.startsWith('/')
    ? `${import.meta.env.BASE_URL}${activeVideoSrc.slice(1)}`
    : activeVideoSrc
}
                  poster={
  !localPreviewUrls[project.id] && project.posterSrc
    ? `${import.meta.env.BASE_URL}${project.posterSrc.replace(/^\//, '')}`
    : undefined
}
                  playsInline
                  loop
                  muted={isMuted}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onClick={togglePlay}
                  className="h-full w-full cursor-pointer object-cover"
                />

                {/* Minimal luxury player control bar */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-sm border border-[#F5F0E6]/15 bg-[#0B0B0B]/75 px-3 py-2 backdrop-blur-md">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePlay}
                      aria-label={isPlaying ? 'Pause video' : 'Play video'}
                      className="flex h-8 w-8 items-center justify-center text-[#F5F0E6] transition-colors hover:text-[#D6B46A]"
                    >
                      {isPlaying ? (
                        <Pause className="h-4 w-4" />
                      ) : (
                        <Play className="h-4 w-4 fill-current" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={replayVideo}
                      aria-label="Replay video"
                      className="flex h-8 w-8 items-center justify-center text-[#A7A29A] transition-colors hover:text-[#F5F0E6]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <span className="text-[11px] tracking-[0.1em] text-[#A7A29A]">
                    {localPreviewUrls[project.id] ? 'Local Preview' : project.duration}
                  </span>

                  <button
                    type="button"
                    onClick={toggleMute}
                    aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                    className="flex h-8 w-8 items-center justify-center text-[#F5F0E6] transition-colors hover:text-[#D6B46A]"
                  >
                    {isMuted ? (
                      <VolumeX className="h-4 w-4" />
                    ) : (
                      <Volume2 className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </>
            ) : (
              /* Replaceable Video Placeholder */
              <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-[#13203A] via-[#0F1219] to-[#0B0B0B] p-8 text-center">
                <div className="mb-6 flex h-28 w-20 items-end justify-center relative">
                  <div className="absolute top-0 h-5 w-8 rounded-t-[2px] border border-[#C5CAD2]/45 bg-[#C5CAD2]/20" />
                  <div className="flex h-22 w-20 flex-col items-center justify-center rounded-[2px] border border-[#C5CAD2]/35 bg-[#0C0E12]">
                    <span className="font-serif-display text-xs tracking-[0.24em] text-[#C5CAD2]">
                      NOIRÉ
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px] tracking-[0.18em] text-[#C5CAD2]/80">
                  <Film className="h-4 w-4" />
                  <span>Video Placeholder</span>
                </div>
                <p className="mt-3 text-[13px] leading-relaxed text-[#A7A29A]">
                  The final {project.title} commercial file has not been uploaded yet. Replace it in{' '}
                  <code className="text-[#F5F0E6]">src/data/studioData.ts</code> or preview a local
                  MP4 below.
                </p>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="video/*"
                  onChange={handleLocalFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="mt-6 inline-flex items-center gap-2 border border-[#D6B46A]/60 px-4 py-2.5 text-[12px] font-medium tracking-[0.08em] text-[#D6B46A] transition-colors hover:bg-[#D6B46A] hover:text-[#0B0B0B] rounded-sm"
                >
                  <Upload className="h-3.5 w-3.5" />
                  <span>Preview Local Video</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right: Editorial Project Brief */}
        <div className="flex flex-1 flex-col overflow-y-auto p-6 sm:p-8 lg:p-10">
          <div className="flex items-center gap-3 text-[12px] tabular-nums tracking-[0.18em] text-[#D6B46A] pr-10">
            <span>PROJECT {project.number}</span>
            <span aria-hidden="true">·</span>
            <span className="text-[#A7A29A]">{project.category}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-3 font-serif-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-medium leading-[1.05] text-[#F5F0E6]"
          >
            {project.title}
          </h2>

          {project.tagline && (
            <p className="mt-2 font-serif-display italic text-[22px] text-[#E7CE93]">
              &ldquo;{project.tagline}&rdquo;
            </p>
          )}

          <p className="mt-5 text-[15px] leading-[1.7] text-[#A7A29A]">
            {project.shortDescription}
          </p>

          {/* Specification Table */}
          <dl className="mt-7 divide-y divide-[#F5F0E6]/10 border-y border-[#F5F0E6]/10 text-[14px]">
            {project.product && (
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="text-[#A7A29A]">Product</dt>
                <dd className="col-span-2 text-[#F5F0E6]">{project.product}</dd>
              </div>
            )}
            <div className="grid grid-cols-3 gap-4 py-3.5">
              <dt className="text-[#A7A29A]">Style</dt>
              <dd className="col-span-2 text-[#F5F0E6]">{project.style}</dd>
            </div>
            {project.visualIdentity && (
              <div className="grid grid-cols-3 gap-4 py-3.5">
                <dt className="text-[#A7A29A]">Visual Identity</dt>
                <dd className="col-span-2 text-[#F5F0E6] leading-relaxed">
                  {project.visualIdentity}
                </dd>
              </div>
            )}
            <div className="grid grid-cols-3 gap-4 py-3.5">
              <dt className="text-[#A7A29A]">Format</dt>
              <dd className="col-span-2 text-[#F5F0E6]">{project.format}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-3.5">
              <dt className="text-[#A7A29A]">Duration</dt>
              <dd className="col-span-2 text-[#F5F0E6] tabular-nums">{project.duration}</dd>
            </div>
            <div className="grid grid-cols-3 gap-4 py-3.5">
              <dt className="text-[#A7A29A]">Project Type</dt>
              <dd className="col-span-2 text-[#D6B46A]">{project.projectType}</dd>
            </div>
          </dl>

          {/* Palette Swatches */}
          <div className="mt-6">
            <div className="text-[12px] tracking-[0.14em] text-[#A7A29A]">Color Palette</div>
            <div className="mt-3 flex flex-wrap gap-5">
              {project.palette.map((swatch) => (
                <div key={swatch.hex} className="flex items-center gap-2.5">
                  <span
                    className="h-5 w-5 rounded-full border border-[#F5F0E6]/25 shrink-0"
                    style={{ backgroundColor: swatch.hex }}
                  />
                  <span className="text-[13px] text-[#F5F0E6]">{swatch.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Footer Modal Navigation */}
          <div className="mt-auto pt-8 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                className="inline-flex h-10 items-center gap-1.5 border border-[#F5F0E6]/20 px-3.5 text-[12px] tracking-[0.06em] text-[#F5F0E6] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] rounded-sm"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Previous</span>
              </button>
              <button
                type="button"
                onClick={goNext}
                className="inline-flex h-10 items-center gap-1.5 border border-[#F5F0E6]/20 px-3.5 text-[12px] tracking-[0.06em] text-[#F5F0E6] transition-colors hover:border-[#D6B46A] hover:text-[#D6B46A] rounded-sm"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href="#contact"
              onClick={onClose}
              className="inline-flex h-10 items-center justify-center bg-gold-gradient px-5 text-[12px] font-semibold tracking-[0.08em] text-[#0B0B0B] rounded-sm whitespace-nowrap"
            >
              Request Similar Concept
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
