"use client";
import COCDescription from "./COCDescription";
import COCHeadline from "./COCHeadline";
import StoryblokButtonLight from "@/components/buttons/StoryblokButtonLight";
import { storyblokEditable } from "@storyblok/react/rsc";
import COCSubheadline from "./COCSubheadline";
import COCBottomQuote from "./COCBottomQuote";

export default function COC({ blok }) {
  return (
    <section
      {...storyblokEditable(blok)}
      className="coc-section"
    >
      <div className="coc-wrapper">
        <div className="coc-deco-moons-div">
          {blok.moonsimage?.filename && (
            <img
              src={blok.moonsimage.filename}
              alt={
                blok.moonsimage.alt ||
                blok.headline ||
                ""
              }
            />
          )}
        </div>
        <div className="coc-text-content-and-image-div">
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
          <div className="coc-text-content-div">
            <COCHeadline
              headline={blok.headline}
            ></COCHeadline>
            <COCSubheadline
              subheadline={blok.subheadline}
            ></COCSubheadline>
            <COCDescription
              description={blok.description}
            ></COCDescription>
            <COCBottomQuote
              bottom_quote={blok.bottom_quote}
            ></COCBottomQuote>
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
