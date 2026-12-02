import { storyblokEditable } from "@storyblok/react";

const TestimonialCard = ({ blok }) => {
  return (
    <div
      {...storyblokEditable(blok)}
      className="testimonial-card"
    >
      {blok.quoteicon && (
        <img
          src={blok.quoteicon.filename}
          alt={blok.name}
          className="testimonial-card-image"
        />
      )}
      <blockquote className="testimonial-card-quote">
        {blok.quote}
      </blockquote>
    </div>
  );
};

export default TestimonialCard;
