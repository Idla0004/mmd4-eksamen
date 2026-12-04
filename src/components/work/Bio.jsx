import Image from "next/image";

const Bio = () => {
  return (
    <section className="bio-section-wrapper">
      <div className="bio-section">
        <div className="bio-text-content-and-button-div">
          <h2>Bio and Occult Vitae</h2>
          <p className="bio-subheadline">
            Mariia Snebjørk Damkjær. Copenhagen,
            Denmark.
          </p>
          <p className="bio-teaser-info-text">
            Clairgnostic tarot reader, published
            author, modern witch, online mystic,
            and designer of occult-inspired
            creations. I curate witchy gatherings
            and create spaces — virtual and real —
            where intuition, magick, and community
            can meet.
          </p>
        </div>
        <div className="bio-image-wrapper">
          <Image
            src="/assets/mariia_bio.webp"
            height={500}
            width={500}
            alt="image of Mariia laying down"
          ></Image>
        </div>
      </div>
    </section>
  );
};

export default Bio;
