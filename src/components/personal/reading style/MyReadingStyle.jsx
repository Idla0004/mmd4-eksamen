import Image from "next/image";
import * as Dialog from "@radix-ui/react-dialog";
import NextButtonYellow from "../../buttons/NextButtonYellow";
import EthicsDialogBox from "./EthicsDialogBox";

const MyReadingStyle = () => {
  return (
    <div className="reading-background">
      <section className="my-reading-style-section">
        <div className="my-reading-style-wrapper">
          <h2 className="my-reading-headline">
            My Reading Style
          </h2>
          <div className="my-reading-text-wrapper">
            <div className="my-reading-text-content">
              <p className="my-reading-text-blok">
                I read tarot through the lens of
                clairgnosticism—a deep inner
                knowing that guides the core of my
                practice. My readings blend
                traditional tarot symbolism with
                intuitive insight, creating a
                grounded yet expansive experience
                for each seeker. I specialize in
                going deep. Whether you’re
                navigating a creative block,
                considering a career shift,
                experiencing a spiritual
                awakening, or standing at a major
                life crossroads—I’m here for the
                big questions. The deeper the
                topic, the more transformative and
                empowering the reading tends to
                be.
              </p>
              <p className="my-reading-text-blok">
                I’m known for offering what I call
                tough love with heart. That means
                you’ll get the truth—direct and
                unfiltered—but always paired with
                compassion, clarity, and a sense
                of direction. I want you to walk
                away with insights you can
                actually use, not just pretty
                words. My goal is to empower and
                inspire you—to help you move
                forward in a way that feels both
                meaningful and sustainable. Please
                dive in to my code of ethics!
              </p>
            </div>
            <div className="ethics-dialog-box-closed">
              <Dialog.Root>
                <Dialog.Trigger asChild>
                  <NextButtonYellow
                    href={""}
                    title={"Code of Ethics"}
                  ></NextButtonYellow>
                </Dialog.Trigger>

                <EthicsDialogBox />
              </Dialog.Root>
            </div>
          </div>
          <Image
            className="moon-phases"
            src="/assets/moon_phases.png"
            width={0}
            height={0}
            sizes="100vw"
            alt="moon phases illustration"
          />
        </div>
      </section>
    </div>
  );
};

export default MyReadingStyle;
