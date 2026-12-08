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
      {blok.guest_card?.map((card) => (
        <GuestBloggerCard
          key={card._uid}
          blok={card}
        />
      ))}
    </section>
  );
};

export default GuestBloggers;
