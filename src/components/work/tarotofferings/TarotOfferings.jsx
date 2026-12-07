import NextButtonYellow from "@/components/buttons/NextButtonYellow";
import TarotCarousel from "./TarotCarousel";

const TarotOfferings = () => {
  return (
    <section className="tarot-offerings-section">
      <div className="tarot-offerings-wrapper">
        <h2>Tarot Offerings</h2>
        <div className="tarot-offerings-content-div ">
          <TarotCarousel></TarotCarousel>
          <div className="tarot-personal-btn-div">
            <NextButtonYellow
              title={"personal tarot reading"}
              href={"/personal"}
            ></NextButtonYellow>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TarotOfferings;
