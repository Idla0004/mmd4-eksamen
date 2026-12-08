import { storyblokEditable } from "@storyblok/react";
import StoryblokButtonPurple from "@/components/buttons/StoryblokButtonPurple";

const GuestBloggerCard = ({ blok }) => {
  return (
    <div
      {...storyblokEditable(blok)}
      className="guest-blogger-card-div"
    >
      <div className="guest-blogger-div">
        {blok.image?.filename && (
          <img
            src={blok.image.filename}
            alt={
              blok.image.alt ||
              blok.headline ||
              ""
            }
            className="guest-blogger-card-image"
          />
        )}
      </div>
      <div className="guest-blogger-text-div">
        <p className="guest-blogger-date">
          {blok.date}
        </p>
        <h3 className="guest-blogger-headline">
          {blok.headline}
        </h3>
        <p className="guest-blogger-description">
          {blok.description}
        </p>
        <p className="guest-blogger-byblogger">
          {blok.byblogger}
        </p>
        <p className="guest-blogger-blogger">
          {blok.name}
        </p>
      </div>
      <StoryblokButtonPurple
        button_text={blok.button_text}
        button={blok.button}
      ></StoryblokButtonPurple>
    </div>
  );
};
export default GuestBloggerCard;
