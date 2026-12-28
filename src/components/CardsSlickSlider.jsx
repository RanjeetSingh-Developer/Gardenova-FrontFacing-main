import { Children, useEffect, useMemo, useState } from "react";
import ReactSlick from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Slider =
  typeof ReactSlick === "function" ? ReactSlick : ReactSlick?.default;

function getSlidesToShow(width) {
  if (width < 640) return 1;
  if (width < 992) return 1;
  return 3;
}

export default function CardsSlickSlider({
  children,
  className = "",
  slideClassName = "cards-slick-slide",
}) {
  const slides = Children.toArray(children);
  const slideCount = slides.length;
  const [slidesToShow, setSlidesToShow] = useState(() =>
    typeof window !== "undefined" ? getSlidesToShow(window.innerWidth) : 3
  );

  useEffect(() => {
    const onResize = () => setSlidesToShow(getSlidesToShow(window.innerWidth));
    onResize();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const settings = useMemo(() => {
    const show = Math.min(slidesToShow, slideCount || 1);

    return {
      dots: slideCount > show,
      infinite: slideCount > show,
      speed: 600,
      slidesToShow: show,
      slidesToScroll: show,
      autoplay: slideCount > show,
      autoplaySpeed: 5000,
      pauseOnHover: true,
      pauseOnFocus: true,
      arrows: false,
      swipeToSlide: false,
      centerMode: false,
      variableWidth: false,
    };
  }, [slidesToShow, slideCount]);

  if (slideCount === 0) return null;

  const wrapperClass = ["cards-slick-slider", className].filter(Boolean).join(" ");

  if (!Slider) {
    return (
      <div className={wrapperClass}>
        <div className="card-wrapper">{slides}</div>
      </div>
    );
  }

  return (
    <div className={wrapperClass}>
      <Slider key={slidesToShow} {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className={slideClassName}>
            {slide}
          </div>
        ))}
      </Slider>
    </div>
  );
}
