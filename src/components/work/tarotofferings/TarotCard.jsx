"use client";

import Image from "next/image";
import { useState } from "react";

const TarotCard = ({
  src,
  alt,
  title,
  description,
}) => {
  const [isClicked, setIsClicked] =
    useState(false);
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
        <div
          className={`tarot-overlay ${isClicked ? "show-overlay" : ""}`}
        >
          <p className="tarot-overlay-text">
            {description}
          </p>
        </div>
      </div>

      <blockquote className="tarot-card-quote">
        {title}
      </blockquote>
      <button
        className="yellow-btn"
        onClick={() =>
          setIsClicked(
            (showOverlay) => !showOverlay,
          )
        }
      >
        {`${isClicked ? "show less" : "show more"}`}
      </button>
    </div>
  );
};

export default TarotCard;
