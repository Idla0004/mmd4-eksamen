import NextButtonYellow from "@/components/buttons/NextButtonYellow";
import Image from "next/image";
import { useState } from "react";

const TarotCard = ({
  src,
  alt,
  title,
  description,
}) => {
  isClicked = useState(false);
  return (
    <div className="tarot-offerings-card">
      <div className="tarot-img-and-overlay">
        <Image
          width={500}
          height={500}
          src={src}
          alt={alt}
          className="tarot-card-image"
        />
        <div class="tarot-overlay">
          <p class="tarot-overlay-text">
            {description}
          </p>
        </div>
      </div>

      <blockquote className="tarot-card-quote">
        {title}
      </blockquote>
      <NextButtonYellow
        onClick={isClicked}
        href={""}
        title={"read more"}
      ></NextButtonYellow>
    </div>
  );
};

export default TarotCard;
