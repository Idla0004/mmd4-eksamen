import { storyblokEditable } from "@storyblok/react";
import BlogPost from "./BlogPost";

const BlogPostSection = ({ blok }) => {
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
          {blok.blog_post?.map((card) => (
            <BlogPost
              key={card._uid}
              blok={card}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogPostSection;
