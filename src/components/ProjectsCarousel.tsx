'use client';

import Image from 'next/image';
import { useEffect, useState } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import { WheelGesturesPlugin } from 'embla-carousel-wheel-gestures';
// models
import { OpenedModal, ProjectProps } from '@models/layout';
// hooks
import { useTranslation } from '@i18n/index';

// Embla needs more slides than it shows in order to loop, so the list is repeated
const COPIES = 3;

interface ProjectsCarouselProps {
  projects: ProjectProps[];
  isPaused: boolean;
  onOpen: (name: OpenedModal) => void;
}

const ProjectsCarousel: React.FC<ProjectsCarouselProps> = ({
  projects,
  isPaused,
  onOpen,
}) => {
  const { t } = useTranslation();

  const [autoplay] = useState(() =>
    Autoplay({
      delay: 5000,
      stopOnInteraction: false,
      stopOnMouseEnter: true,
      breakpoints: {
        '(prefers-reduced-motion: reduce)': { active: false },
      },
    }),
  );
  const [wheelGestures] = useState(() => WheelGesturesPlugin());
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start' },
    isPaused ? [wheelGestures] : [autoplay, wheelGestures],
  );
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => setSelected(emblaApi.selectedScrollSnap());
    emblaApi.on('select', onSelect).on('reInit', onSelect);

    return () => {
      emblaApi.off('select', onSelect).off('reInit', onSelect);
    };
  }, [emblaApi]);

  const activeIndex = selected % projects.length;

  const goTo = (index: number) => {
    // the closest copy of the requested project
    let delta = (index - activeIndex + projects.length) % projects.length;
    if (delta > projects.length / 2) delta -= projects.length;

    const total = projects.length * COPIES;
    emblaApi?.scrollTo((selected + delta + total) % total);
    emblaApi?.plugins().autoplay?.reset();
  };

  return (
    <div>
      <div
        ref={emblaRef}
        className="overflow-hidden select-none cursor-grab active:cursor-grabbing"
      >
        <div className="flex -ml-8 touch-pan-y">
          {Array.from({ length: COPIES }, (_, copy) =>
            projects.map((project) => (
              <div
                key={`${copy}-${project.titleKey}`}
                className="group min-w-0 shrink-0 basis-full md:basis-1/2 pl-8"
                aria-hidden={copy > 0 || undefined}
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden mb-6 bg-slate-800 border border-slate-700/50">
                  <Image
                    alt={project.name || ''}
                    className="w-full h-full object-fill group-hover:scale-105 transition-transform duration-500"
                    src={project.thumbnail}
                    sizes="(min-width: 768px) 50vw, 100vw"
                    loading="eager"
                    draggable={false}
                  />
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <div className="flex items-center gap-1">
                  <h5 className="text-slate-100 text-xl font-bold mb-1">
                    {t(project.titleKey)}
                  </h5>

                  {project.name && (
                    <button
                      type="button"
                      className="flex cursor-pointer"
                      aria-label={t(project.titleKey)}
                      tabIndex={copy > 0 ? -1 : undefined}
                      onClick={() => onOpen(project.name!)}
                    >
                      <span className="material-symbols-outlined text-slate-400">
                        info
                      </span>
                    </button>
                  )}
                </div>
                <p className="text-slate-400">{t(project.tagsKey)}</p>
              </div>
            )),
          )}
        </div>
      </div>

      <div className="flex justify-center gap-2 mt-8">
        {projects.map((project, index) => (
          <button
            key={project.titleKey}
            type="button"
            className={`h-2.5 rounded-full cursor-pointer transition-all ${index === activeIndex ? 'w-8 bg-primary' : 'w-2.5 bg-slate-600 hover:bg-slate-400'}`}
            aria-label={t(project.titleKey)}
            aria-current={index === activeIndex || undefined}
            onClick={() => goTo(index)}
          />
        ))}
      </div>
    </div>
  );
};

export default ProjectsCarousel;
