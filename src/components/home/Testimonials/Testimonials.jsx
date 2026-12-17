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
      <div className="testimonials-disclaimer">
        <p className="testimonials-disclaimer-text">
          *All testimonials has been carefully
          anonymized, edited and abbreviated.
        </p>
      </div>
      <TestimonialsCarousel
        testimonials={blok.testimonials}
      />
    </section>
  );
};

export default Testimonials;
