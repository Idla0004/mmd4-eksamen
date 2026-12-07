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
              <h3 className="bio-dialog-headline">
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
            <h3 className="bio-dialog-headline">
              OccultVitae
            </h3>
            <div className="bio-dialog-occult-vitae-text-div">
              <h4 className="bio-dialog-sub-subhead">
                Esoteric Training & Courses
              </h4>

              <ul>
                <li>
                  Day of the Dead / All Souls Day
                  - Ritual workshops by Ida Van
                  Der Lee (Københavns Kommune -
                  Vester Kirkegård)
                </li>
                <li>
                  Esoteric astrology at
                  Astrologiskolen with Jona
                  Olavsdottir in Copenhagen
                </li>
                <li>
                  Biddy Tarot Certified Tarot
                  Advisor. 
                </li>
                <li>
                  Plus various online courses from
                  esoteric teachers, modern
                  witches, magicians and tarot
                  readers: Marco Visconti, Linda
                  Rauch, Liz Worth, Sarah Faith
                  Gottesdiener, Mami Onami, Gina
                  Spriggs etc.
                </li>
                <li>
                  Clairvoyance school in
                  Copenhagen
                </li>
                <li>
                  Clairvoyance course in
                  Klampenborg
                </li>
              </ul>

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
