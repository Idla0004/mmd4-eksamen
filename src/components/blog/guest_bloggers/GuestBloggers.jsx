import { storyblokEditable } from "@storyblok/react";
import GuestBloggerCard from "@/components/blog/guest_bloggers/GuestBloggerCard";

const GuestBloggers = ({ blok }) => {
  return (
    <section
      {...storyblokEditable(blok)}
      className="guest-bloggers"
    >
      <h2 className="guest-bloggers-headline">
        {blok.title}
      </h2>
      <div className="guest-bloggers-container">
        {blok.guest_card?.map((card) => (
          <GuestBloggerCard
            key={card._uid}
            blok={card}
          />
        ))}
      </div>
      <div className="guest-blogger-moon-image-div">
        {blok.image?.filename && (
          <img
            src={blok.image.filename}
            alt={
              blok.image.alt ||
              blok.headline ||
              ""
            }
            className="guest-blogger-moon-image"
          />
        )}
      </div>
    </section>
  );
};

export default GuestBloggers;
