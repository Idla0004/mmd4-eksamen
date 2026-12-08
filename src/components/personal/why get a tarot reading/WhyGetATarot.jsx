import TarotCarousel from "../WhyGetTarotCarousel";
import WhyGetATarotCard from "./WhyGetATarotCard";

const WhyGetATarot = () => {
  return (
    <section className="why-get-a-tarot-section">
      <h1>Why get a Tarot reading?</h1>
      <TarotCarousel>
        <WhyGetATarotCard />
      </TarotCarousel>
    </section>
  );
};

export default WhyGetATarot;
