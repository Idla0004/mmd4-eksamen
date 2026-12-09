import NextButtonYellow from "@/components/buttons/NextButtonYellow";
import Image from "next/image";

const FaceToFacecPractical = () => {
  return (
    <div className="practical-stuff">
      <div className="practical-stuff-wrapper">
        <div className="practical-stuff-card">
          <h4>Location</h4>
          <p>
            We will meet up in the beautiful Hotel
            25 Hours close to both Nørreport and
            Kongens Nytorv. There are plenty of
            space, flexible hours, exellent vibes
            and great coffee and drinks. And I
            have an agreement aswell as a personal
            connection with the hotel.
          </p>
        </div>
        <div className="practical-stuff-card">
          <h4>Price</h4>
          <p className="practical-price">
            1234 DKK for 45 min
          </p>
          <p>
            I accept all credit cards. (Deposit of
            222 DKK must be paid in advance in
            order to confirm the booking. I will
            send you a payment link via email once
            we’re settled on a date and time)
          </p>
        </div>
        <div className="practical-stuff-card">
          <h4 className="attention-headline">
            Attention
          </h4>
          <div className="practical-list">
            <Image
              className="practical-pentagram-img"
              src={"/assets/icon_light_star.png"}
              width={25}
              height={25}
              alt="illustration of pentagram star"
            />
            <p>
              Please note that ALL bookings and
              payments goes through me, NOT the
              hotel.
            </p>
          </div>
          <div className="practical-list">
            <Image
              className="practical-pentagram-img"
              src={"/assets/icon_light_star.png"}
              width={25}
              height={25}
              alt="illustration of pentagram star"
            />
            <p>
              Cancellations are accepted until 24
              hours before the booking, after 24
              hours you lose your deposit.
            </p>
          </div>
        </div>
      </div>
      <div className="booking-btn">
        <NextButtonYellow
          href={"/booking"}
          title={"Book personal tarot reading"}
        />
      </div>
    </div>
  );
};

export default FaceToFacecPractical;
