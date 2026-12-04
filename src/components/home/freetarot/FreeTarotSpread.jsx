"use client";
import FreeTarotDescription from "./FreeTarotDescription";
import FreeTarotHeadline from "./FreeTarotHeadline";
import StoryblokButton from "../../StoryblokButton";
import { storyblokEditable } from "@storyblok/react/rsc";

export default function FreeTarotSpread({
  blok,
}) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="free-tarot-section"
    >
      <div className="free-tarot-post-wrapper">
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
        <div className="free-tarot-text-content-and-button-div">
          <div className="free-tarot-text-content-div">
            <FreeTarotHeadline
              headline={blok.headline}
            ></FreeTarotHeadline>
            <FreeTarotDescription
              description={blok.description}
            ></FreeTarotDescription>
          </div>
          <div className="free-tarot-button">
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
