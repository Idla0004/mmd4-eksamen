"use client";
import { storyblokEditable } from "@storyblok/react";
import * as Dialog from "@radix-ui/react-dialog";
import WorkDialogBox from "./WorkDialogBox";

const WorkCards = ({ blok }) => {
  const dialog = Array.isArray(blok.dialog_box)
    ? blok.dialog_box[0]
    : blok.dialog_box;
  return (
    <Dialog.Root>
      <div
        {...storyblokEditable(blok)}
        className="work-card"
      >
        {blok.image?.filename && (
          <img
            src={blok.image.filename}
            alt={blok.name}
            className="work-card-image"
          />
        )}
        <div className="work-title-and-btn">
          <h3 className="work-headline">
            {blok.title}
          </h3>
          <Dialog.Trigger asChild>
            <button
              className="purple-btn"
              aria-label="open dialog box with more info"
            >
              {blok.button_text}
            </button>
          </Dialog.Trigger>
        </div>
      </div>
      <WorkDialogBox dialog={dialog} />
    </Dialog.Root>
  );
};

export default WorkCards;
