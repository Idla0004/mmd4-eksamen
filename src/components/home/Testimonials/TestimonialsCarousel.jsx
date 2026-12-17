"use client";
import useEmblaCarousel from "embla-carousel-react";
import {
  MdArrowForwardIos,
  MdArrowBackIosNew,
} from "react-icons/md";
import TestimonialCard from "./TestimonialCard";

export default function TestimonialsCarousel({
  testimonials = [],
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
          {testimonials.map((testimonial) => (
            <div
              className="embla-slide"
              key={testimonial._uid}
            >
              <TestimonialCard
                blok={testimonial}
              />
            </div>
          ))}
        </div>
      </div>
      <div className="embla-btns">
        <button
          className="embla-prev"
          onClick={() => emblaApi?.scrollPrev()}
        >
          <MdArrowBackIosNew
            size={25}
            aria-label="scroll to previous testimonial"
          />
        </button>
        <button
          className="embla-next"
          onClick={() => emblaApi?.scrollNext()}
        >
          <MdArrowForwardIos
            size={25}
            aria-label="scroll to next testimonial"
          />
        </button>
      </div>
    </div>
  );
}
