import Image from "next/image";
import NextButtonYellow from "../buttons/NextButtonYellow";

const AboutMariia = () => {
  return (
    <section className="about-section-wrapper">
      <div className="about-section">
        <Image
          src="/assets/about_mariia.webp"
          width={200}
          height={300}
          alt="portrait image of Mariia"
        ></Image>
        <div className="about-text-content-and-buttons">
          <h2>About Mariia</h2>
          <div className="about-text-div">
            <div className="about-capital-first-letter-div">
              <p>I´</p>
              <p>
                m Mariia. A witch of many trades,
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
                experience.{" "}
              </p>
            </div>
            <p>
              Or bring me into the room when you
              need an occult perspective, a strong
              creative eye and someone who sees
              connections and possibilities others
              might miss. So whether you need a
              tarot reader, a witch, a speaker, a
              creative collaborator or simply
              someone to ask, “What do you see?”
            </p>
            <p>Let's talk!</p>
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
