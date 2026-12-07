import NextButtonYellow from "@/components/buttons/NextButtonYellow";
import Image from "next/image";

const TarotCard = ({ src, alt, title }) => {
  return (
    <div className="tarot-offerings-card">
      <Image
        width={500}
        height={500}
        src={src}
        alt={alt}
        className="tarot-card-image"
      />

      <blockquote className="tarot-card-quote">
        {title}
      </blockquote>
      <NextButtonYellow
        href={""}
        title={"read more"}
      ></NextButtonYellow>
    </div>
  );
};

export default TarotCard;
