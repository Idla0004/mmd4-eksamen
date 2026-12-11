import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import NextButtonYellow from "../../buttons/NextButtonYellow";
import WhatIsTarotDialogBox from "./WhatIsTarotDialog";

Image;

const WhatIsTarot = () => {
  return (
    <section
      className="what-is-tarot-section"
      id="what-is-tarot-section"
    >
      <div className="what-is-tarot-wrapper">
        <div className="what-is-tarot-text-content">
          <h2 className="what-is-tarot-headline">
            What is Tarot?
          </h2>
          <h3>The Cards Never Lie...</h3>
          <p className="what-is-tarot-text">
            I personally like to think of tarot as
            an occult and mystical card game that
            I use to connect with the Universe as
            well as my own subconscious. Tarot is
            a tool that helps put issues,
            situations and challenges into
            perspective and to gain inspiration
            for moving forward.
          </p>
          <div className="what-is-tarot-dialog-box-closed">
            <Dialog.Root>
              <Dialog.Trigger asChild>
                <NextButtonYellow
                  href={""}
                  title={"Learn more about tarot"}
                />
              </Dialog.Trigger>

              <WhatIsTarotDialogBox />
            </Dialog.Root>
          </div>
        </div>
        <Image
          className="what-is-tarot-img"
          src="/assets/cardspread-1.webp"
          width={500}
          height={500}
          alt="image of tarot spread laid out on table"
        />
      </div>
    </section>
  );
};

export default WhatIsTarot;
