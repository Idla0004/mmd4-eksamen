"use client";
import * as Dialog from "@radix-ui/react-dialog";

const BioDialogBox = () => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="dialog-overlay" />
      <Dialog.Content className="dialog-box">
        <div className="dialog-headline-and-close-btn">
          <Dialog.Close asChild>
            <button
              className="close-dialog-btn purple-btn"
              aria-label="Close dialog"
            >
              Close
            </button>
          </Dialog.Close>
          <Dialog.Title className="dialog-headline"></Dialog.Title>
        </div>
        <div className="dialog-text-area">
          <h4 className="dialog-subhead"></h4>
          <Dialog.Description></Dialog.Description>
          <Dialog.Description></Dialog.Description>
          <Dialog.Description></Dialog.Description>
          <Dialog.Description></Dialog.Description>
          <Dialog.Description></Dialog.Description>
          <div className="dialog-endtext">
            <Dialog.Description></Dialog.Description>
          </div>
        </div>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default BioDialogBox;
