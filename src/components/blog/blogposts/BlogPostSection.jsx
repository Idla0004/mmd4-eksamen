"use client";
import { storyblokEditable } from "@storyblok/react";
import BlogPost from "./BlogPost";
import { useState } from "react";

const BlogPostSection = ({ blok }) => {
  const [isClicked, setIsClicked] =
    useState(false);

  /* AI HAR HJULPET MED DETTE  */
  /* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 09/12/2026] */
  const [visibleCount, setVisibleCount] =
    useState(8);
  const posts = blok.blog_post ?? [];
  const visiblePosts = posts.slice(
    0,
    visibleCount,
  );
  /**************/

  return (
    <section
      {...storyblokEditable(blok)}
      className="blog-post-section"
    >
      <div className="blog-post-wrapper">
        <h2 className="blog-post-title">
          {blok.title}
        </h2>
        <div className="blog-post-container">
          {visiblePosts.map((card) => (
            <BlogPost
              key={card._uid}
              blok={card}
            />
          ))}
        </div>

        <div className="all-blog-posts-more-btn">
          {visibleCount < posts.length && (
            <button
              className="purple-btn all-blog-posts-button"
              onClick={() =>
                setVisibleCount(
                  (count) => count + 8,
                )
              }
            >
              View more posts
            </button>
          )}
        </div>
      </div>
    </section>
  );
};

export default BlogPostSection;
