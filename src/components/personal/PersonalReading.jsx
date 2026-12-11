import Link from "next/link";
import Image from "next/image";

const PersonalReading = () => {
  return (
    <section className="personal-reading-section">
      <div className="personal-top-wrapper">
        <div className="personal-headline-and-text">
          <h1 className="personal-tarot-headline">
            Personal Tarot Reading
          </h1>
          <div className="personal-text">
            <div className="personal-first-text-row">
              <p className="personal-uppercase-text">
                Do you want to meet me for a
                personal tarot reading
              </p>
              <p className="personal-info-text">
                in Copenhagen or would you rather
                have an online tarot reading? Both
                options are possible!
              </p>
              <Link
                aria-label="get in touch button"
                href="/contact"
                className="yellow-btn personal-reading-btn"
              >
                Get in touch
              </Link>
            </div>
            <div className="personal-second-text-row">
              <p className="personal-uppercase-text">
                Do you want to know more about
                tarot
              </p>
              <p className="personal-info-text">
                before we delve into your reading?
                You have come to the right page!
                Read about what Tarot is and why
                people get Tarot readings.
              </p>
              <Link
                aria-label="scroll to more information about tarot"
                href="#what-is-tarot-section"
                className="yellow-btn personal-reading-btn"
              >
                Read More about tarot
              </Link>
            </div>
          </div>
        </div>
        <Image
          className="personal-tarot-img"
          src="/assets/card_shuffle.webp"
          width={0}
          height={0}
          sizes="100vw"
          alt="shuffling tarot cards"
        />
      </div>
    </section>
  );
};

export default PersonalReading;
