import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { PageView } from '../types';
import { SISTER_CONCERNS, SisterConcernEntry } from '../data/mockData';

const PREFERRED_ORDER = [
  'property-development',
  'town-development',
  'holdings',
  'global-education',
  'agro-fisheries',
  'garments',
  'systems',
  'logistics',
  'media',
  'foundation',
  'hotels-resorts',
<<<<<<< HEAD
  'aasceend-limited'
=======
  'aasceend-limited',
  'ag-six-point',
  'ag-media-communications'
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
];

const EXCLUDED_CONCERN_IDS = new Set(['ag-six-point', 'ag-media-communications']);

const ORDERED_CONCERNS = SISTER_CONCERNS.filter(
  (concern) => !EXCLUDED_CONCERN_IDS.has(concern.id)
).sort((a, b) => {
  const indexA = PREFERRED_ORDER.indexOf(a.id);
  const indexB = PREFERRED_ORDER.indexOf(b.id);

  return (
    (indexA === -1 ? PREFERRED_ORDER.length : indexA) -
    (indexB === -1 ? PREFERRED_ORDER.length : indexB)
  );
});

const TOTAL = ORDERED_CONCERNS.length;

// Normalize visual logo sizes across PNGs with differing internal padding
const LOGO_OPTICAL_SCALE: Record<string, number> = {
  'property-development': 0.96,
  'town-development': 1.18,
  'holdings': 1.0,
  'global-education': 0.88,
  'agro-fisheries': 1.2,
  'garments': 0.95,
  'systems': 0.95,
  'logistics': 1.2,
  'media': 0.95,
  'foundation': 0.95,
  'hotels-resorts': 0.95,
<<<<<<< HEAD
  'asceend-limited': 0.96
=======
  'asceend-limited': 0.96,
  'ag-six-point': 0.96,
  'ag-media-communications': 0.95
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
};
// 4 duplicated sets provide a deep buffer for seamless wrap-around in both directions
const INFINITE_ITEMS = [
  ...ORDERED_CONCERNS,
  ...ORDERED_CONCERNS,
  ...ORDERED_CONCERNS,
  ...ORDERED_CONCERNS
];

interface SisterConcernsCarouselProps {
  onNavigate?: (view: PageView) => void;
}

export const SisterConcernsCarousel: React.FC<SisterConcernsCarouselProps> = ({
  onNavigate
}) => {
  const [visibleCount, setVisibleCount] = useState(5);
  const [cardWidth, setCardWidth] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  // Animation and physics state in refs for 60fps/120fps hardware acceleration
  const currentOffsetRef = useRef(0);
  const targetOffsetRef = useRef(0);
  const currentSpeedRef = useRef(45); // pixels per second
  const cardWidthRef = useRef(0);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const animIdRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);

  // Drag interaction state
  const dragStartRef = useRef<{
    pointerId: number;
    startX: number;
    startOffset: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  // Calculate visible cards based on viewport width
  const getVisibleCount = useCallback((width: number) => {
    if (width < 640) return 2;
    if (width < 1024) return 3;
    return 5;
  }, []);

  // Synchronize layout dimensions
  const updateDimensions = useCallback(() => {
    if (!containerRef.current) return;
    const containerWidth = containerRef.current.clientWidth;
    if (containerWidth <= 0) return;

    const count = getVisibleCount(window.innerWidth);
    const cardW = containerWidth / count;
    const prevCardW = cardWidthRef.current;

    setVisibleCount(count);
    setCardWidth(cardW);
    cardWidthRef.current = cardW;

    const setTotalWidth = cardW * TOTAL;

    // Initialize to the second set (Set 1) so there is buffer on both sides
    if (currentOffsetRef.current === 0 && setTotalWidth > 0) {
      currentOffsetRef.current = setTotalWidth;
      targetOffsetRef.current = setTotalWidth;
    } else if (prevCardW > 0 && prevCardW !== cardW) {
      const ratio = cardW / prevCardW;
      currentOffsetRef.current *= ratio;
      targetOffsetRef.current *= ratio;
    }
  }, [getVisibleCount]);

  useEffect(() => {
    updateDimensions();

    const handleResize = () => {
      updateDimensions();
    };

    window.addEventListener('resize', handleResize);

    const observer = new ResizeObserver(() => {
      updateDimensions();
    });

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
    };
  }, [updateDimensions]);

  // Main continuous smooth animation loop
  useEffect(() => {
    let running = true;

    const animate = (time: number) => {
      if (!running) return;

      if (lastTimeRef.current === null) {
        lastTimeRef.current = time;
      }

      // Delta time in seconds, clamped to prevent jump after background tab
      const delta = Math.min((time - lastTimeRef.current) / 1000, 0.1);
      lastTimeRef.current = time;

      const track = trackRef.current;
      const cardW = cardWidthRef.current;

      if (track && cardW > 0 && TOTAL > 0) {
        const setTotalWidth = cardW * TOTAL;

        if (!isDraggingRef.current) {
          // When hovered with cursor, glides smoothly at 25px/s (never stops!)
          // When not hovered, glides smoothly at 45px/s
          const targetSpeed = isHoveredRef.current ? 25 : 45;

          // Smooth transition between speeds
          currentSpeedRef.current +=
            (targetSpeed - currentSpeedRef.current) * Math.min(1, delta * 6);

          // Advance continuous progress
          targetOffsetRef.current += currentSpeedRef.current * delta;

          // Spring-like lerp to smoothly follow targetOffset (especially after clicking Prev/Next arrows)
          const lerpFactor = 1 - Math.exp(-14 * delta);
          currentOffsetRef.current +=
            (targetOffsetRef.current - currentOffsetRef.current) * lerpFactor;
        }

        // Seamless wrap-around boundary within [setTotalWidth, setTotalWidth * 2)
        while (currentOffsetRef.current >= setTotalWidth * 2) {
          currentOffsetRef.current -= setTotalWidth;
          targetOffsetRef.current -= setTotalWidth;
          if (dragStartRef.current) {
            dragStartRef.current.startOffset -= setTotalWidth;
          }
        }

        while (currentOffsetRef.current < setTotalWidth) {
          currentOffsetRef.current += setTotalWidth;
          targetOffsetRef.current += setTotalWidth;
          if (dragStartRef.current) {
            dragStartRef.current.startOffset += setTotalWidth;
          }
        }

        // Apply hardware-accelerated transform directly
<<<<<<< HEAD

        
        track.style.transform =`translate3d(${-currentOffsetRef.current}px, 0, 0)`;
=======
        track.style.transform = `translate3d(${-currentOffsetRef.current}px, 0, 0)`;
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
      }

      animIdRef.current = requestAnimationFrame(animate);
    };

    animIdRef.current = requestAnimationFrame(animate);

    return () => {
      running = false;
      if (animIdRef.current !== null) {
        cancelAnimationFrame(animIdRef.current);
      }
      lastTimeRef.current = null;
    };
  }, []);

  // Arrow controls: smoothly nudge forward or backward by 1 card
<<<<<<< HEAD

=======
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  const handlePrev = useCallback(() => {
    const cardW = cardWidthRef.current;
    if (cardW > 0) {
      targetOffsetRef.current -= cardW;
    }
  }, []);

  const handleNext = useCallback(() => {
    const cardW = cardWidthRef.current;
    if (cardW > 0) {
      targetOffsetRef.current += cardW;
    }
  }, []);

<<<<<<< HEAD
  // Pointer drag interactions ("cursor take smooth cholte thakbe")

=======
  // Pointer drag interactions ("cursor dhorle smooth cholte thakbe")
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!event.isPrimary || event.button !== 0 || dragStartRef.current) return;

    suppressClickRef.current = false;
    dragStartRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startOffset: currentOffsetRef.current,
      moved: false
    };
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = event.clientX - drag.startX;

    if (!drag.moved && Math.abs(distance) > 5) {
      drag.moved = true;
      isDraggingRef.current = true;
      setIsDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }

    if (drag.moved) {
      const newOffset = drag.startOffset - distance;
      currentOffsetRef.current = newOffset;
      targetOffsetRef.current = newOffset;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${-newOffset}px, 0, 0)`;
      }
    }
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragStartRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.moved) {
      suppressClickRef.current = true;
      targetOffsetRef.current = currentOffsetRef.current;
    }

    dragStartRef.current = null;
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  const handleCardClick = (concern: SisterConcernEntry) => {
    if (suppressClickRef.current) {
      suppressClickRef.current = false;
      return;
    }

    if (concern.divisionId) {
      onNavigate?.({ type: 'division', divisionId: concern.divisionId });
    } else {
      onNavigate?.({ type: 'about' });
    }
  };

  const stepPercent = 100 / visibleCount;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 lg:pb-28 select-text">
      <div className="text-center mb-8">
        <h2 className="text-2xl sm:text-3xl font-extrabold font-heading text-[#154b32] uppercase tracking-wider">
          SISTER CONCERNS
        </h2>
        <div className="w-12 h-1  mx-auto mt-2 rounded-full" />
<<<<<<< HEAD
=======
        {/* <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-xl mx-auto">
          Driving diversified industrial, real estate, technological, and agricultural innovation across Bangladesh.
        </p> */}
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
      </div>

      <div
        className="relative group/carousel py-2 px-1"
        onMouseEnter={() => {
          isHoveredRef.current = true;
        }}
        onMouseLeave={() => {
          isHoveredRef.current = false;
        }}
      >
        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="absolute -left-1 sm:-left-3 top-1/2 -translate-y-1/2 z-30 w-7 sm:w-8 h-10 sm:h-12 bg-[#1c5f40] hover:bg-green-700 text-white rounded-md flex items-center justify-center shadow-lg transition-transform active:scale-90 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="absolute -right-1 sm:-right-3 top-1/2 -translate-y-1/2 z-30 w-7 sm:w-8 h-10 sm:h-12 bg-[#174d33] hover:bg-green-700 text-white rounded-md flex items-center justify-center shadow-lg transition-transform active:scale-90 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.5} />
        </button>

        {/* Scrollable Viewport */}
        <div
          ref={containerRef}
          className={`overflow-hidden py-3 px-1 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
          style={{ touchAction: 'pan-y' }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onLostPointerCapture={finishDrag}
          onClickCapture={event => {
            if (suppressClickRef.current) {
              event.preventDefault();
              event.stopPropagation();
              setTimeout(() => {
                suppressClickRef.current = false;
              }, 50);
            }
          }}
        >
          {/* Animated Track */}
          <div
            ref={trackRef}
            className="flex items-center will-change-transform"
            style={{
              display: 'flex',
              willChange: 'transform'
            }}
          >
            {INFINITE_ITEMS.map((concern, index) => (
              <div
                key={`${concern.id}-${index}`}
                className="shrink-0 px-2 sm:px-2.5"
                style={{
                  width: cardWidth > 0 ? `${cardWidth}px` : `${stepPercent}%`
                }}
              >
                <div
                  onClick={() => handleCardClick(concern)}
                  title={`${concern.name} · ${concern.sector}`}
                  className="bg-white rounded-2xl border border-neutral-200/90 shadow-xs hover:shadow-md hover:border-green-500/60 transition-all duration-300 h-28 sm:h-32 flex items-center justify-center px-4 py-3 sm:px-5 sm:py-3.5 group hover:-translate-y-1 relative cursor-pointer overflow-hidden"
                >
<<<<<<< HEAD
                  <div className="w-44 sm:w-48 h-16 sm:h-18 flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-105">
=======
                  <div className="w-44 sm:w-48 h-16 sm:h-[72px] flex items-center justify-center pointer-events-none transition-transform duration-300 group-hover:scale-105">
>>>>>>> 1e6b75998cd7eab16ccd1121c48e9574d99f4a28
                    <img
                      src={concern.logoUrl}
                      alt={concern.name}
                      className="w-full h-full object-contain"
                      style={{
                        transform: `scale(${LOGO_OPTICAL_SCALE[concern.id] ?? 1})`
                      }}
                      loading="lazy"
                      draggable={false}
                      onError={event => {
                        const image = event.currentTarget;
                        if (image.getAttribute('src') !== concern.originalAsset) {
                          image.src = concern.originalAsset;
                        }
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
