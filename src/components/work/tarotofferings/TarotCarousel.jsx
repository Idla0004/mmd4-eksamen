"use client";
import useEmblaCarousel from "embla-carousel-react";
import {
  MdArrowForwardIos,
  MdArrowBackIosNew,
} from "react-icons/md";
import TarotCard from "./TarotCard";

export default function TarotCarousel({
  tarotcards = [],
}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    slidesToScroll: 1,
  });

  return (
    <div className="embla">
      <div
        className="embla-viewport"
        ref={emblaRef}
      >
        <div className="embla-container">
          {tarotcards.map((tarotcard) => (
            <div
              className="embla-slide"
              key={tarotcard._uid}
            >
              <TarotCard title={title} />
            </div>
          ))}
        </div>
      </div>
      <button
        className="embla-prev"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <MdArrowBackIosNew
          size={25}
          aria-label="scroll to previous tarot offering"
        />
      </button>
      <button
        className="embla-next"
        onClick={() => emblaApi?.scrollNext()}
      >
        <MdArrowForwardIos
          size={25}
          aria-label="scroll to next tarot offering"
        />
      </button>
    </div>
  );
}
