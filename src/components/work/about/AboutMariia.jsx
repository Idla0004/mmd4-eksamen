import Image from "next/image";
import NextButtonYellow from "../../buttons/NextButtonYellow";

const AboutMariia = () => {
  return (
    <section className="about-section-wrapper">
      <div className="about-section">
        <div className="about-img-wrapper">
          <Image
            src="/assets/about_mariia.webp"
            width={600}
            height={600}
            alt="portrait image of Mariia"
          ></Image>
        </div>
        <div className="about-text-content-and-buttons">
          <h1>About Mariia</h1>
          <div className="about-text-div">
            <div className="about-capital-first-letter-div">
              <p className="about-first-letter">
                I
              </p>
              <p>
                'm Mariia. A witch of many trades,
                clairgnostic tarot reader, event
                curator, designer, writer and
                creator of strange things and
                magical spaces. I bring together
                occult knowledge, intuition,
                creativity and an eye for
                concepts, curation, details and
                aesthetics. You can hire me to
                read tarot at your next event,
                invite me to give a talk, host a
                workshop or create a magical
                experience.
              </p>
            </div>
            <div className="about-second-column">
              <p>
                Or bring me into the room when you
                need an occult perspective, a
                strong creative eye and someone
                who sees connections and
                possibilities others might miss.
                So whether you need a tarot
                reader, a witch, a speaker, a
                creative collaborator or simply
                someone to ask, “What do you see?”
              </p>
              <p className="about-bottom-quote">
                Let's talk!
              </p>
            </div>
          </div>
          <div className="about-button-div">
            <NextButtonYellow
              href={"/personal"}
              title={"learn more about tarot"}
            ></NextButtonYellow>
            <NextButtonYellow
              href={"/booking"}
              title={"book me for work"}
            ></NextButtonYellow>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutMariia;
