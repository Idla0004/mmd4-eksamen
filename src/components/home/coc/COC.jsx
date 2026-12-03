"use client";
import COCDescription from "./COCDescription";
import COCHeadline from "./COCHeadline";
import StoryblokButtonLight from "../../StoryblokButtonLight";
import { storyblokEditable } from "@storyblok/react/rsc";

export default function COC({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="lobstermoon-and-coc-section"
    >
      <div className="coc-wrapper">
        <div className="coc-deco-moons-div">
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
        <div className="coc-text-content-and-image-div">
          <div className="coc-text-content-div">
            <LobsterHeadline
              headline={blok.headline}
            ></LobsterHeadline>
            <LobsterDescription
              description={blok.description}
            ></LobsterDescription>
          </div>

          <div className="coc-image-div">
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
        <div className="coc-button-div">
          <StoryblokButtonLight
            button_text={blok.button_text}
            button={blok.button}
          ></StoryblokButtonLight>
        </div>
      </div>
    </section>
  );
}
