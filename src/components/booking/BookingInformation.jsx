"use client";
import { useState } from "react";
import Image from "next/image";

const BookingInformation = () => {
  const [isClicked, setIsClicked] =
    useState(false);
  return (
    <div className="booking-information">
      <div className="booking-info-text">
        <h1>Personal online tarot reading</h1>
        <div className="booking-text-wrapper">
          <p className="booking-person">
            with Mariia Snebjørk Damkjær
          </p>
          <p className="booking-price">
            Price: DKK 888.00
          </p>
          <div className="booking-info-text-div">
            <p className="booking-info-text-column-one-div">
              Dedicate 45 minutes to explore your
              questions and receive insights from
              the tarot cards.
            </p>
            <div
              className={`booking-info-text-column-two ${isClicked ? "show-text" : ""}`}
            >
              <p>
                Tailored to your needs, I can
                customize the reading specifically
                for you and your chosen theme.
                Within the given time frame, we
                can pull as many cards as needed.
                Together, we'll collaborate on
                formulating the most insightful
                questions, allowing us to explore
                issues or situations from multiple
                perspectives. Whether you wish to
                concentrate on a specific theme or
                explore various areas, the choice
                is yours.
              </p>
            </div>
            <div className="booking-info-read-more-btn">
              <button
                className="yellow-btn booking-info-btn"
                onClick={() =>
                  setIsClicked(
                    (showText) => !showText,
                  )
                }
              >{`${isClicked ? "read less" : "read more"}`}</button>
            </div>
          </div>
        </div>
      </div>
      <Image
        src={"/assets/mariia_booking.webp"}
        width={400}
        height={400}
        alt="Portrait image of Mariia Snebjørk Damkjær"
      />
    </div>
  );
};

export default BookingInformation;
