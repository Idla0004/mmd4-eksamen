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
      <GuestBloggerCard headline={headline} />
    </section>
  );
};

export default GuestBloggers;
