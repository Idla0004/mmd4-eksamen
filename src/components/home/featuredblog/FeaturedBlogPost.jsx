"use client";
import FeaturedBlogPostDescription from "./FeaturedBlogPostDescription";
import FeaturedBlogPostHeadline from "./FeaturedBlogHeadline";
import { storyblokEditable } from "@storyblok/react/rsc";
import FeaturedBlogSubheadline from "./FeaturedBlogSubheadline";
import FeaturedBlogBlogger from "./FeaturedBlogBlogger";
import StoryblokButtonPurple from "@/components/buttons/StoryblokButtonPurple";
import FeaturedBlogByHeadline from "./FeaturedBlogByHeadline";

export default function FeaturedBlogPost({
  blok,
}) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="featured-blog-post-section"
    >
      <div className="featured-blog-post-wrapper">
        <div className="featured-blog-post-image-and-headline-div">
          <FeaturedBlogPostHeadline
            headline={blok.headline}
          ></FeaturedBlogPostHeadline>
          {blok.image?.filename && (
            <img
              src={blok.image.filename}
              alt={
                blok.image.alt ||
                blok.headline ||
                ""
              }
            />
          )}
        </div>
        <div className="featured-blog-post-text-content-and-button-div">
          <FeaturedBlogSubheadline
            subheadline={blok.subheadline}
          ></FeaturedBlogSubheadline>
          <FeaturedBlogPostDescription
            description={blok.description}
          ></FeaturedBlogPostDescription>
          <FeaturedBlogByHeadline
            by_blogger={blok.by_blogger}
          ></FeaturedBlogByHeadline>
          <FeaturedBlogBlogger
            blogger={blok.blogger}
          ></FeaturedBlogBlogger>
          <div className="featured-blog-post-button">
            <StoryblokButtonPurple
              button_text={blok.button_text}
              button={blok.button}
            ></StoryblokButtonPurple>
          </div>
        </div>
        <div className="featured-blog-post-stars-div">
          {blok.stars_image?.filename && (
            <img
              src={blok.stars_image.filename}
              alt={
                blok.stars_image.alt ||
                blok.headline ||
                ""
              }
            />
          )}
        </div>
      </div>
    </section>
  );
}
