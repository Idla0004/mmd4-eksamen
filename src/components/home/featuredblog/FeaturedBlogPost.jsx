"use client";
import FeaturedBlogPostDescription from "./FeaturedBlogPostDescription";
import FeaturedBlogPostHeadline from "./FeaturedBlogHeadline";
import StoryblokButton from "../../StoryblokButton";
import { storyblokEditable } from "@storyblok/react/rsc";
import FeaturedBlogSubheadline from "./FeaturedBlogSubheadline";
import FeaturedBlogBlogger from "./FeaturedBlogBlogger";

export default function FeaturedBlogPost({
  blok,
}) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="featured-blog-post-section"
    >
      <div className="featured-blog-post-wrapper">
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
        <div className="featured-blog-post-text-content-and-button-div">
          <div className="featured-blog-post-text-content-div">
            <FeaturedBlogPostHeadline
              headline={blok.headline}
            ></FeaturedBlogPostHeadline>
            <FeaturedBlogPostDescription
              description={blok.description}
            ></FeaturedBlogPostDescription>
            <FeaturedBlogSubheadline
              subheadline={blok.subheadline}
            ></FeaturedBlogSubheadline>
            <FeaturedBlogBlogger
              blogger={blok.blogger}
            ></FeaturedBlogBlogger>
          </div>
          <div className="featured-blog-post-button">
            <StoryblokButton
              button_text={blok.button_text}
              button={blok.button}
            ></StoryblokButton>
          </div>
        </div>
      </div>
    </section>
  );
}
