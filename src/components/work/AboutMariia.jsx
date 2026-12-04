import Image from "next/image";

const AboutMariia = () => {
  return (
    <section className="about-section-wrapper">
      <div className="about-section">
        <Image
          src="/assets/about_mariia.webp"
          width={200}
          height={300}
          alt="portrait image of Mariia"
        ></Image>
        <div className="about-text-content-and-buttons"></div>
        <h2></h2>
      </div>
    </section>
  );
};

export default AboutMariia;
