"use client";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import {
  MdArrowBackIosNew,
  MdArrowForwardIos,
} from "react-icons/md";
import WorkCards from "./WorkCards";

/* AI HELPED WITH THIS */
/* Reference: Mistral AI © 2026. Mistral AI (Baseret på Mistral Large 4) [Lokaliseret 03/12/2026] */

function useMediaQuery(query) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = (e) => setMatches(e.matches);
    mql.addEventListener("change", onChange);
    return () =>
      mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export default function WorkCardsCarousel({
  cards = [],
}) {
  const isCarouselActive = useMediaQuery(
    "(max-width: 1285px)",
  );
  /* */

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
    active: isCarouselActive,
  });

  return (
    <div className="embla-work">
      <div
        className="embla-work-viewport"
        ref={emblaRef}
      >
        <div className="embla-work-container">
          {cards.map((card) => (
            <div
              className="embla-work-slide"
              key={card._uid}
            >
              <WorkCards blok={card} />
            </div>
          ))}
        </div>
      </div>

      {isCarouselActive && (
        <>
          <button
            className="embla-work-prev"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Go to previous card"
          >
            <MdArrowBackIosNew size={25} />
          </button>
          <button
            className="embla-work-next"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Go to next card"
          >
            <MdArrowForwardIos size={25} />
          </button>
        </>
      )}
    </div>
  );
}
