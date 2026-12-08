"use client";
import HeroDescription from "./HeroDescription";
import HeroHeadline from "./HeroHeadline";
import StoryblokButton from "@/components/buttons/StoryblokButton";
import { storyblokEditable } from "@storyblok/react/rsc";

export default function Hero({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="hero-section-wrapper"
    >
      <div className="hero-section">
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
        <div className="hero-text-content-and-button-div">
          <div className="hero-text-content-div">
            <HeroHeadline
              headline={blok.headline}
            ></HeroHeadline>
            <HeroDescription
              description={blok.description}
            ></HeroDescription>
          </div>
          <div className="hero-button">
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
