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
              description={
                "Some of my readings are now offered online via Zoom, allowing us to connect face-to-face no matter where you are in the world. In these live sessions, we explore your cards together in real time, creating space for dialogue, clarity, and intuitive insight."
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"face-to-face in copenhagen"}
              src={"/assets/tarot_priestess.webp"}
              alt={
                "image of tarot card: the priestess"
              }
              description={
                "If you’re local or visiting Copenhagen, I also offer in-person face-to-face readings at the beautiful Hotel 25Hours in the center of town, for those who prefer to sit together in a shared, grounded space."
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"events"}
              src={"/assets/tarot_hangedman.webp"}
              alt={
                "image of tarot card: the hanged man"
              }
              description={
                "I also offer tarot readings for private and public events, including birthdays, bachelorette parties, festivals, and corporate gatherings. With extensive experience reading in many different settings and for all kinds of people, I bring a warm, intuitive presence wherever I’m invited."
              }
            />
          </div>
          <div className="tarot-embla-slide">
            <TarotCard
              title={"pdf readings"}
              src={"/assets/tarot_star.webp"}
              alt={
                "image of tarot card: the star"
              }
              description={
                "Only a small number of written readings are released each year. This format allows me to move slowly with your cards, listening deeply and shaping a grounded, no-fluff interpretation. You’ll receive a thoughtfully designed PDF with your reading and beautifully captured photos of your spread—a keepsake to return to. If you’d like to know when these limited editions become available, sign up for Moon Mail—subscribers are always the first to hear."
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
