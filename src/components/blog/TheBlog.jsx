"use client";
import { useState } from "react";

const TheBlog = () => {
  const [isClicked, setIsClicked] =
    useState(false);
  return (
    <section className="the-blog-section">
      <div className="the-blog-section-wrapper">
        <h1>The blog</h1>
        <div className="the-blog-text-div">
          <div className="the-blog-text-column-one-div">
            <p>
              Welcome to The Blog, a space
              dedicated to tarot, cartomancy,
              divination, magick, spirituality,
              creativity, witchcraft, intuition,
              shadow work, the Moon, cosmic
              cycles, inner wisdom, and all things
              mystical and esoteric. Created as an
              alternative to social media, this
              blog offers a free, safe, and
              inspiring space to explore the
              weird, the witchy, the
              transformative, and the wonderfully
              strange.
            </p>
          </div>
          <div
            className={`the-blog-text-column-two ${isClicked ? "show-text" : ""}`}
          >
            <p>
              Here you'll find posts by resident
              blogger Mariia and a vibrant,
              ever-evolving circle of tarot
              readers, cartomancers, spiritual
              creatives, witches, intuitive
              entrepreneurs, healers, seekers,
              mystics, thinkers, storytellers, and
              other magical misfits -each bringing
              their own unique perspective to the
              strange, sacred, and unseen.
            </p>
          </div>
          <div className="the-blog-more-btn">
            <button
              className="yellow-btn the-blog-button"
              onClick={() =>
                setIsClicked(
                  (showText) => !showText,
                )
              }
            >{`${isClicked ? "read less" : "read more"}`}</button>
          </div>
        </div>
        <div className="the-blog-bottom-quote-div">
          <p>
            If you feel called to contribute your
            voice, art, or insights, please reach
            out at:
          </p>
          <p className="the-blog-lobster-moon-mail">
            lobstermoontarot@gmail.com
          </p>
        </div>
      </div>
    </section>
  );
};

export default TheBlog;
