import NextButtonYellow from "@/components/buttons/NextButtonYellow";
import Image from "next/image";

const FaceToFaceOptions = () => {
  return (
    <div className="face-to-options">
      <div className="options-wrapper">
        <div className="face-option">
          <Image
            className="option-illustration"
            src="/assets/icon_sun.png"
            width={25}
            height={25}
            alt="half filled sun illustration"
          />
          <h4>
            Meet Me for a Tarot Reading in
            Copenhagen
          </h4>
          <p>
            Join me for a tarot reading in
            Copenhagen and experience the magic
            that unfolds in a face-to-face
            session. The unique interaction,
            connection, and energy create an
            extraordinary experience like no
            other.Anticipation builds as we delve
            into the unknown, uncovering the
            insights the cards hold for you.
          </p>
        </div>
        <div className="face-option">
          <Image
            className="option-illustration"
            src="/assets/icon_moon.png"
            width={25}
            height={25}
            alt="half filled moon illustration"
          />
          <h4>Rest Assured</h4>
          <p>
            My commitment is to empower you,
            leaving you with renewed hope and
            inspiration, regardless of the cards'
            revelations. Dedicate 45 minutes to
            explore your questions and receive
            insights from the tarot cards.
            Tailored to your needs, I can
            customize the reading specifically for
            you and your chosen theme.
          </p>
        </div>
        <div className="face-option">
          <Image
            className="option-illustration"
            src="/assets/icon_star.png"
            width={25}
            height={25}
            alt="half filled star illustration"
          />
          <h4>Together, we'll collaborate</h4>
          <p>
            On formulating the most insightful
            questions, allowing us to explore
            issues or situations from multiple
            perspectives. Within the given time
            frame, we can pull as many cards as
            needed. Whether you wish to
            concentrate on a specific theme or
            explore various areas, the choice is
            yours. The entire 45 minutes are
            dedicated to you and your unique
            experience!
          </p>
        </div>
      </div>
      <p className="face-to-face-end-text">
        I eagerly anticipate meeting you and
        unveiling the secrets your "fortune"
        holds.
      </p>
      <div className="booking-btn">
        <NextButtonYellow
          href={"/booking"}
          title={"Book personal tarot reading"}
        />
      </div>
    </div>
  );
};

export default FaceToFaceOptions;
