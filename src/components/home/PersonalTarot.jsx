"use client";
import PersonalTarotDescription from "./PersonalTarotDescription";
import PersonalTarotHeadline from "./PersonalTarotHeadline";
import StoryblokButton from "./StoryblokButton";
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
      <div>
        <div>
          <PersonalTarotHeadline
            headline={blok.headline}
          ></PersonalTarotHeadline>
          <PersonalTarotDescription
            description={blok.description}
          ></PersonalTarotDescription>
        </div>
        <StoryblokButton
          button_text={blok.button_text}
          button={blok.button}
        ></StoryblokButton>
      </div>
    </section>
  );
}
