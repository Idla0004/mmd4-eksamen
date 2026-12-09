"use client";
import PersonalTarotDescription from "./PersonalTarotDescription";
import PersonalTarotHeadline from "./PersonalTarotHeadline";
import StoryblokButton from "@/components/buttons/StoryblokButton";
import { storyblokEditable } from "@storyblok/react/rsc";

export default function PersonalTarot({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="personal-tarot-section"
    >
      {blok.image?.filename && (
        <img
          src={blok.image.filename}
          alt={
            blok.image.alt || blok.headline || ""
          }
        />
      )}
      <div className="personal-tarot-text-content-and-button-div">
        <div className="personal-tarot-text-content-div">
          <PersonalTarotHeadline
            headline={blok.headline}
          ></PersonalTarotHeadline>
          <PersonalTarotDescription
            description={blok.description}
          ></PersonalTarotDescription>
        </div>
        <div className="personal-tarot-button">
          <StoryblokButton
            button_text={blok.button_text}
            button={blok.button}
          ></StoryblokButton>
        </div>
      </div>
    </section>
  );
}
