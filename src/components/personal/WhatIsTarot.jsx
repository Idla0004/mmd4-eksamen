import Image from "next/image";

Image;

const WhatIsTarot = () => {
  return (
    <section className="what-is-tarot-section">
      <div className="what-is-tarot-wrapper">
        <div className="what-is-tarot-text-content">
          <h2 className="what-is-tarot-headline">
            What is Tarot?
          </h2>
          <h4>The Cards Never Lie..</h4>
          <p className="what-is-tarot-text">
            I personally like to think of tarot as
            an occult and mystical card game that
            I use to connect with the Universe as
            well as my own subconscious. Tarot is
            a tool that helps put issues,
            situations and challenges into
            perspective and to gain inspiration
            for moving forward.
          </p>
          <button className="yellow-btn what-is-tarot-btn">
            Read More
          </button>
        </div>
        <Image
          className="what-is-tarot-img"
          src="/assets/cardspread-1.webp"
          width={500}
          height={500}
          alt="image of tarot spread laid out on table"
        />
      </div>
    </section>
  );
};

export default WhatIsTarot;
