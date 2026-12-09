"use client";
import { storyblokEditable } from "@storyblok/react";
import StoryblokButton from "@/components/buttons/StoryblokButton";

const BlogPost = ({ blok }) => {
  return (
    <div
      {...storyblokEditable(blok)}
      className="blog-post-card-div"
    >
      <div className="blog-post-image-div">
        {blok.image?.filename && (
          <img
            src={blok.image.filename}
            alt={
              blok.image.alt ||
              blok.headline ||
              ""
            }
            className="blog-post-card-image"
          />
        )}
      </div>
      <div className="blog-post-text-div">
        <p className="blog-post-date">
          {blok.date}
        </p>
        <h3 className="blog-post-headline">
          {blok.headline}
        </h3>
        <p className="blog-post-description">
          {blok.description}
        </p>
      </div>
      <div className="blog-post-btn-div">
        <StoryblokButton
          button_text={blok.button_text}
          button={blok.button}
        ></StoryblokButton>
      </div>
    </div>
  );
};
export default BlogPost;
