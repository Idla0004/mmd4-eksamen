"use client";
import { storyblokEditable } from "@storyblok/react";
import * as Dialog from "@radix-ui/react-dialog";
import ScrollBar from "@/components/ScrollBar";

const WorkDialogBox = ({ dialog }) => {
  if (!dialog) return null;
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="dialog-overlay" />
      <Dialog.Content
        {...storyblokEditable(dialog)}
        className="dialog-box"
      >
        <ScrollBar>
          <div className="dialog-headline-and-close-btn">
            <Dialog.Close asChild>
              <button
                className="close-dialog-btn purple-btn"
                aria-label="Close dialog"
              >
                {dialog.button_text}
              </button>
            </Dialog.Close>
            <Dialog.Title className="dialog-headline">
              {dialog.headline}
            </Dialog.Title>
          </div>
          <div className="dialog-text-area">
            <h4 className="dialog-subhead">
              {dialog.subhead}
            </h4>
            <Dialog.Description>
              {dialog.textarea_one}
            </Dialog.Description>
            <Dialog.Description>
              {dialog.textarea_two}
            </Dialog.Description>
            <Dialog.Description>
              {dialog.textarea_three}
            </Dialog.Description>
            <Dialog.Description>
              {dialog.textarea_four}
            </Dialog.Description>
            <Dialog.Description>
              {dialog.textarea_five}
            </Dialog.Description>
            <div className="dialog-endtext">
              <Dialog.Description>
                {dialog.endtext}
              </Dialog.Description>
            </div>
          </div>
        </ScrollBar>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default WorkDialogBox;
