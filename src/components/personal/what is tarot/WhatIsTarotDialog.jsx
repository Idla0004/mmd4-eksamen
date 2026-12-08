"use client";
import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import ScrollBar from "../../ScrollBar";

const WhatIsTarotDialogBox = () => {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="what-is-dialog-overlay">
        <Dialog.Content className="what-is-dialog-box">
          <div className="what-is-close-btn">
            <Dialog.Close asChild>
              <button
                className="what-is-close-dialog-btn yellow-btn"
                aria-label="Close dialog"
              >
                Close
              </button>
            </Dialog.Close>
          </div>
          <ScrollBar color="yellow">
            <div className="what-is-dialog-text-area">
              <h3 className="what-is-dialog-headline">
                The Cards Never Lie...
              </h3>
              <div className="what-is-text-divider">
                <div className="what-is-text-area-one">
                  <Dialog.Description>
                    I personally like to think of
                    tarot as an occult and
                    mystical card game that I use
                    to connect with the Universe
                    as well as my own
                    subconscious.
                  </Dialog.Description>
                  <Dialog.Description>
                    Tarot is a tool that helps put
                    issues, situations and
                    challenges into perspective
                    and to gain inspiration for
                    moving forward.
                  </Dialog.Description>
                  <h4>
                    Tarot can be used for many
                    things:
                  </h4>
                  <ul className="what-is-list">
                    <li>
                      For self growth and
                      introspection.
                    </li>
                    <li>
                      For the creative process.
                    </li>
                    <li>
                      For career consultation.
                    </li>
                    <li>
                      For clarity, decision making
                      and confirmation.
                    </li>
                    <li>
                      To help people evolve as a
                      spiritual beings.
                    </li>
                  </ul>
                  <Dialog.Description>
                    I use tarot to help my clients
                    with everything from broken
                    hearts to spiritual
                    awakenings, and from everyday
                    shenanigans to life or death
                    issues.
                  </Dialog.Description>
                </div>
                <div className="what-is-text-area-two">
                  <Dialog.Description>
                    One word of advice for the
                    seeker is to always approach a
                    tarot reading with openness
                    and trust in your heart. You
                    don’t need to know all about
                    tarot to be able to trust the
                    process and be open to what
                    messages you might be
                    receiving.
                  </Dialog.Description>
                  <Dialog.Description>
                    Also be aware that every tarot
                    reader is different and will
                    put their personal
                    experiences, beliefs and
                    personality into the reading.
                    So every reading will be
                    unique. 
                  </Dialog.Description>
                  <Dialog.Description>
                    If you’re interested in
                    learning more about the basics
                    of tarot please check out my
                    blog post, The Tarot basics…
                  </Dialog.Description>
                  <Link
                    className="what-is-dialog-link yellow-btn"
                    href={
                      "https://www.strangecreativespacecrafts.com/terms-conditions"
                    }
                    target="_blank"
                  >
                    The Tarot Basics
                  </Link>
                </div>
              </div>
            </div>
          </ScrollBar>
        </Dialog.Content>
      </Dialog.Overlay>
    </Dialog.Portal>
  );
};

export default WhatIsTarotDialogBox;
