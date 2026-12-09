"use client";
import LobsterDescription from "./LobsterDescription";
import LobsterHeadline from "./LobsterHeadline";
import StoryblokButtonLight from "@/components/buttons/StoryblokButtonLight";
import { storyblokEditable } from "@storyblok/react/rsc";

export default function LobsterMoon({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="lobstermoon-section"
    >
      <div className="lobstermoon-wrapper">
        <div className="lobstermoon-deco-stars-div">
          {blok.starsimage?.filename && (
            <img
              src={blok.starsimage.filename}
              alt={
                blok.starsimage.alt ||
                blok.headline ||
                ""
              }
            />
          )}
        </div>
        <div className="lobstermoon-text-content-and-image-div">
          <div className="lobstermoon-text-content-div">
            <LobsterHeadline
              headline={blok.headline}
            ></LobsterHeadline>
            <LobsterDescription
              description={blok.description}
            ></LobsterDescription>
          </div>

          <div className="lobstermoon-image-div">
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
          </div>
        </div>
        <div className="lobstermoon-button-div">
          <StoryblokButtonLight
            button_text={blok.button_text}
            button={blok.button}
          ></StoryblokButtonLight>
        </div>
      </div>
    </section>
  );
}
