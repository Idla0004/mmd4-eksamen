"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Image from "next/image";
import BioScrollBar from "./BioScrollBar";

const BioDialogBox = () => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="bio-dialog-overlay" />
      <Dialog.Content className="bio-dialog-box">
        <div className="bio-dialog-headline-and-close-btn">
          <Dialog.Close asChild>
            <button
              className="bio-close-dialog-btn purple-btn"
              aria-label="Close dialog"
            >
              Close
            </button>
          </Dialog.Close>
        </div>
        <BioScrollBar>
          <div className="bio-dialog-img-and-title-text-div">
            <Image
              src={
                "/assets/mariia_red_portrait.webp"
              }
              width={500}
              height={500}
              alt={
                "distorted red an blue portrait image of Mariia"
              }
            ></Image>
            <div className="bio-dialog-text-area">
              <Dialog.Title className="bio-dialog-headline">
                Bio and Occult Vitae
              </Dialog.Title>
              <h3 className="bio-dialog-subhead">
                Bio
              </h3>
              <h4 className="bio-dialog-sub-subhead">
                Mariia Snebjørk Damkjær.
                Copenhagen, Denmark.
              </h4>
              <Dialog.Description>
                Clairgnostic tarot reader,
                published author, modern witch,
                online mystic, and designer of
                occult-inspired creations. I
                curate witchy gatherings and
                create spaces—virtual and
                real—where intuition, magick, and
                community can meet.
              </Dialog.Description>
              <Dialog.Description>
                My practice blends divination,
                contemporary witchcraft,
                spellwork, storytelling, and the
                playful, insightful energy of
                modern meme magic(k).
              </Dialog.Description>
              <Dialog.Description>
                I work at the threshold between
                light and shadow, helping others
                find clarity, connection, and a
                spark of illumination in the
                darker places. My work is an open
                path into the living, breathing
                world of modern occult practice.
              </Dialog.Description>
            </div>
          </div>
          <div className="bio-dialog-occult-vitae-div">
            <h3 className="bio-dialog-subhead">
              OccultVitae
            </h3>
            <div className="bio-dialog-occult-vitae-text-div">
              <h4 className="bio-dialog-sub-subhead">
                Sub
              </h4>
              <Dialog.Description>
                <ol>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                </ol>
              </Dialog.Description>
              <h4 className="bio-dialog-sub-subhead">
                Sub
              </h4>
              <Dialog.Description>
                <ol>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                </ol>
              </Dialog.Description>
              <h4 className="bio-dialog-sub-subhead">
                Sub
              </h4>
              <Dialog.Description>
                <ol>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                </ol>
              </Dialog.Description>
              <h4 className="bio-dialog-sub-subhead">
                Sub
              </h4>
              <Dialog.Description>
                <ol>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                  <li></li>
                </ol>
              </Dialog.Description>
              <h4 className="bio-dialog-sub-subhead">
                Sub
              </h4>
              <Dialog.Description></Dialog.Description>

              <Dialog.Description></Dialog.Description>
              <div className="bio-dialog-various-events-div">
                <Dialog.Description>
                  <ol>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                  </ol>
                </Dialog.Description>
                <Dialog.Description>
                  <ol>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                    <li></li>
                  </ol>
                  <p>... and more</p>
                </Dialog.Description>
              </div>
              <Dialog.Description></Dialog.Description>
            </div>
          </div>
        </BioScrollBar>
      </Dialog.Content>
    </Dialog.Portal>
  );
};

export default BioDialogBox;
