import { useCallback, useEffect, useRef, useState } from "react";

const AUTOPLAY_MS = 5000;
const PAUSE_AFTER_INTERACTION_MS = 8000;

function getSlideScrollLeft(track, slide) {
  return (
    track.scrollLeft +
    slide.getBoundingClientRect().left -
    track.getBoundingClientRect().left
  );
}

export default function CardSlider({
  children,
  className = "",
  trackClassName = "card-wrapper",
  slideSelector = ".card",
  ariaLabel = "Card carousel",
}) {
  const trackRef = useRef(null);
  const activeIndexRef = useRef(0);
  const pausedRef = useRef(false);
  const isProgrammaticScrollRef = useRef(false);
  const resumeTimeoutRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideCount, setSlideCount] = useState(0);

  const scrollToIndex = useCallback(
    (index, behavior = "smooth") => {
      const track = trackRef.current;
      if (!track) return;

      const slide = track.querySelectorAll(slideSelector)[index];
      if (!slide) return;

      isProgrammaticScrollRef.current = true;
      track.scrollTo({ left: getSlideScrollLeft(track, slide), behavior });
      activeIndexRef.current = index;
      setActiveIndex(index);

      window.setTimeout(() => {
        isProgrammaticScrollRef.current = false;
      }, behavior === "smooth" ? 700 : 50);
    },
    [slideSelector]
  );

  const updateState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const slides = track.querySelectorAll(slideSelector);
    const count = slides.length;
    setSlideCount(count);

    if (count === 0) {
      activeIndexRef.current = 0;
      setActiveIndex(0);
      return;
    }

    const { scrollLeft } = track;
    let closest = 0;
    let closestDistance = Infinity;
    slides.forEach((slide, index) => {
      const distance = Math.abs(getSlideScrollLeft(track, slide) - scrollLeft);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = index;
      }
    });
    activeIndexRef.current = closest;
    setActiveIndex(closest);
  }, [slideSelector]);

  const pauseAutoplay = useCallback((temporary = false) => {
    pausedRef.current = true;
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    if (temporary) {
      resumeTimeoutRef.current = window.setTimeout(() => {
        pausedRef.current = false;
        resumeTimeoutRef.current = null;
      }, PAUSE_AFTER_INTERACTION_MS);
    }
  }, []);

  const resumeAutoplay = useCallback(() => {
    if (resumeTimeoutRef.current) {
      window.clearTimeout(resumeTimeoutRef.current);
      resumeTimeoutRef.current = null;
    }
    pausedRef.current = false;
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    updateState();

    const onScroll = () => {
      if (!isProgrammaticScrollRef.current) {
        pauseAutoplay(true);
      }
      updateState();
    };

    track.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", updateState);

    const resizeObserver = new ResizeObserver(() => updateState());
    resizeObserver.observe(track);

    return () => {
      track.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", updateState);
      resizeObserver.disconnect();
    };
  }, [updateState, pauseAutoplay, children]);

  useEffect(() => {
    if (slideCount <= 1) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    const intervalId = window.setInterval(() => {
      if (pausedRef.current) return;
      const nextIndex = (activeIndexRef.current + 1) % slideCount;
      scrollToIndex(nextIndex, "instant");
    }, AUTOPLAY_MS);

    return () => window.clearInterval(intervalId);
  }, [slideCount, scrollToIndex]);

  useEffect(() => {
    return () => {
      if (resumeTimeoutRef.current) {
        window.clearTimeout(resumeTimeoutRef.current);
      }
    };
  }, []);

  const handleDotClick = (index) => {
    pauseAutoplay(true);
    scrollToIndex(index);
  };

  return (
    <div className={`card-slider ${className}`.trim()}>
      <div
        ref={trackRef}
        className={trackClassName}
        role="region"
        aria-roledescription="carousel"
        aria-label={ariaLabel}
        aria-live="polite"
        onMouseEnter={() => {
          pausedRef.current = true;
        }}
        onMouseLeave={resumeAutoplay}
        onFocusCapture={() => {
          pausedRef.current = true;
        }}
        onBlurCapture={(e) => {
          if (!e.currentTarget.contains(e.relatedTarget)) {
            resumeAutoplay();
          }
        }}
      >
        {children}
      </div>

      {slideCount > 1 && (
        <div className="card-slider__dots" role="tablist" aria-label="Slides">
          {Array.from({ length: slideCount }, (_, index) => (
            <button
              key={index}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={`Go to slide ${index + 1}`}
              className={`card-slider__dot${index === activeIndex ? " is-active" : ""}`}
              onClick={() => handleDotClick(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
