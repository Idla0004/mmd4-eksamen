import { storyblokEditable } from "@storyblok/react";
import TestimonialsCarousel from "./TestimonialsCarousel";

const Testimonials = ({ blok }) => {
  return (
    <section
      {...storyblokEditable(blok)}
      className="testimonials"
    >
      <h2 className="testimonials-headline">
        {blok.title}
      </h2>
      <TestimonialsCarousel
        testimonials={blok.testimonials}
      />
    </section>
  );
};

export default Testimonials;
