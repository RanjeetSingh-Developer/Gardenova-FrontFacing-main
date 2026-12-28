import { Children, useEffect, useMemo, useState } from "react";
import ReactSlick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

/* Vite + CJS: default import can be { default: Component } instead of the component */
const Slider =
  typeof ReactSlick === "function" ? ReactSlick : ReactSlick?.default;

function getSlidesToShow(width) {
  if (width < 640) return 1;
  if (width < 1024) return 2;
  if (width < 1400) return 3;
  return 3;
}

export default function PlanCardsSlider({ children }) {
  const slides = Children.toArray(children);
  const slideCount = slides.length;
  const [slidesToShow, setSlidesToShow] = useState(() =>
    typeof window !== "undefined" ? getSlidesToShow(window.innerWidth) : 4
  );

  useEffect(() => {
    const onResize = () => setSlidesToShow(getSlidesToShow(window.innerWidth));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const settings = useMemo(() => {
    const show = Math.min(slidesToShow, slideCount || 1);
    const isMobile = show === 1;

    return {
      dots: slideCount > 1,
      infinite: slideCount > show,
      speed: 600,
      slidesToShow: show,
      slidesToScroll: 1,
      autoplay: slideCount > 1,
      autoplaySpeed: 4000,
      pauseOnHover: true,
      pauseOnFocus: true,
      arrows: false,
      swipeToSlide: true,
      centerMode: isMobile && slideCount > 1,
      centerPadding: isMobile ? "24px" : "0px",
    };
  }, [slidesToShow, slideCount]);

  if (slideCount === 0) return null;
  if (!Slider) return <div className="plan-slick-slider">{slides}</div>;

  return (
    <div className="plan-slick-slider">
      <Slider key={slidesToShow} {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="plan-slick-slide">
            {slide}
          </div>
        ))}
      </Slider>
    </div>
  );
}
