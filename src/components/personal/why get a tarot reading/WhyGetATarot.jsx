import Carousel from "../Carousel";
import WhyGetATarotCard from "./WhyGetATarotCard";

const cards = [
  {
    title: "You are at a crossroad...",
    text: "...and you are facing multiple or difficult choices, tarot can help you in the decision process. Tarot can help you see things from a different perspective and give you clarity and inspiration to move forward.",
  },
  {
    title: "You need inspiration...",
    text: "...and you are feeling stuck in your life, your marriage, a project, a process or at work. Tarot can help you find inspiration in the strangest places. Tarot can flip things around and help you to see what is missing, what needs to be explored or what new path could be interesting to follow.",
  },
  {
    title: "You need a different perspective...",
    text: "...and you lack overview or nothing makes sense. Tarot is a great tool for viewing an issue, situation or problem from multiple angles and with different eyes.",
  },
  {
    title:
      "You are starting a creative process...",
    text: "... or you are starting a new project but need a push or a launchpad. Tarot is great at laying the foundation for a good start to any creative process or project. Good for checking in and following up along the way.",
  },
  {
    title: "Life changes all of a sudden...",
    text: "...and you lack overview or nothing makes sense. Tarot is a great tool for viewing an issue, situation or problem from multiple angles and with different eyes.",
  },
  {
    title: "You need advice from the Universe...",
    text: "... Sometimes guidance from the mighty Universe can give you peace and inspiration. Sometimes a simple message from above or below can kick-start something amazing. Sometimes you just need a general check-in.",
  },
  {
    title: "You are in a planning phase...",
    text: ".. Tarot is a great tool for planning. You can get both an overview and go into the details. You can look at your long-term goals and get a head start.",
  },
  {
    title: "You had your heart broken...",
    text: "… or feeling the blues of missing love in your life, tarot can help you to see the great things in life, point at your values and help you to move on by giving you closure and clarity. It can also help you in your search for love.",
  },
  {
    title:
      "You want spiritual or personal growth…",
    text: "...and to work with yourself. Tarot is an amazing friend to hold your hand and advise you along the way. Tarot can help dig deep and get to know yourself better. Tarot can help you find your higher purpose in life.",
  },
];

const WhyGetATarot = () => {
  return (
    <section className="why-get-a-tarot-section">
      <h2>Why get a Tarot reading?</h2>
      <div className="tarot-carousel-wrapper">
        <Carousel>
          {cards.map((card, index) => (
            <WhyGetATarotCard
              key={index}
              title={card.title}
              text={card.text}
            />
          ))}
        </Carousel>
      </div>
    </section>
  );
};

export default WhyGetATarot;
