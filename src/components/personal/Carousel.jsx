"use client";
import { Children } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  MdArrowForwardIos,
  MdArrowBackIosNew,
} from "react-icons/md";

/* AI HELPED WITH THIS */
/* Reference: Mistral AI © 2026. Mistral AI (Baseret på Mistral Large 4) [Lokaliseret 08/12/2026] */
export default function Carousel({
  children,
  options = {},
  className = "",
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    slidesToScroll: 1,
    ...options,
    loop: true,
  });
  /* */

  return (
    <div className={`embla ${className}`}>
      <div
        className="embla-viewport"
        ref={emblaRef}
      >
        <div className="embla-container">
          {Children.map(children, (child) => (
            <div className="embla-slide">
              {child}
            </div>
          ))}
        </div>
      </div>
      <button
        type="button"
        className="embla-prev"
        onClick={() => emblaApi?.scrollPrev()}
        aria-label="Go to previous"
      >
        <MdArrowBackIosNew size={25} />
      </button>
      <button
        type="button"
        className="embla-next"
        onClick={() => emblaApi?.scrollNext()}
        aria-label="Go to next"
      >
        <MdArrowForwardIos size={25} />
      </button>
    </div>
  );
}
