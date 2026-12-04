"use client";
import { storyblokEditable } from "@storyblok/react";
import StoryblokButton from "@/components/StoryblokButton";
import WorkCardsCarousel from "./WorkWithMeCarousel";

const WorkWithMe = ({ blok }) => {
  const workcards = blok.card ?? [];
  return (
    <section
      {...storyblokEditable(blok)}
      className="work-with-me-section"
    >
      <h2 className="work-with-me-headline">
        {blok.headline}
      </h2>
      <div className="work-with-me-content-wrapper">
        <WorkCardsCarousel cards={workcards} />
      </div>
      <button className="work-with-me-button">
        <StoryblokButton
          button_text={blok.button_text}
          button={blok.button}
        ></StoryblokButton>
      </button>
    </section>
  );
};

export default WorkWithMe;
