"use client";
import { storyblokEditable } from "@storyblok/react";
import StoryblokButtonLight from "@/components/buttons/StoryblokButtonLight";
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
      <div className="work-with-me-cards-and-btn-wrapper">
        <div className="work-with-me-content-wrapper">
          <WorkCardsCarousel cards={workcards} />
        </div>
        <div className="work-with-me-button">
          <StoryblokButtonLight
            button_text={blok.button_text}
            button={blok.button}
          ></StoryblokButtonLight>
        </div>
      </div>
    </section>
  );
};

export default WorkWithMe;
