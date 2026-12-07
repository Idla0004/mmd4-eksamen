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
    <div className="tarot-embla">
      <div
        className="tarot-embla-viewport"
        ref={emblaRef}
      >
        <div className="tarot-embla-container">
          <div className="tarot-embla-slide">
            <TarotCard
              title={"online via zoom"}
              src={"/assets/tarot_moon.webp"}
              alt={
                "image of tarot card: the moon"
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"face-to-face in copenhagen"}
              src={"/assets/tarot_priestess.webp"}
              alt={
                "image of tarot card: the moon"
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"events"}
              src={"/assets/tarot_hangedman.webp"}
              alt={
                "image of tarot card: the moon"
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"pdf readings"}
              src={"/assets/tarot_star.webp"}
              alt={
                "image of tarot card: the moon"
              }
            />
          </div>
        </div>
      </div>
      <button
        className="tarot-embla-prev"
        onClick={() => emblaApi?.scrollPrev()}
      >
        <MdArrowBackIosNew
          size={25}
          aria-label="scroll to previous tarot offering"
        />
      </button>
      <button
        className="tarot-embla-next"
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
