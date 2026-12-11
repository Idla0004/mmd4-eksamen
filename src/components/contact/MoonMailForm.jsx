"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

const MoonMailForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");

  const onSubmit = (data) => {
    console.log(data);
    setMessage(
      "Thank you for signing up for the moon mail ♡",
    );
    reset();
  };

  return (
    <div className="contact-moon-mail-div">
      <h2>Seeking free Tarot guidance?</h2>
      <p className="contact-sign-up-text">
        Sign up for the Moon Mail to receive your
        Taroscope every Dark & Full Moon!
      </p>
      <p className="contact-moon-mail-offers-text">
        Along with tarot card deep-dives from the
        Earth Magick deck, special offers, blog
        updates, new designs, limited edition
        deals, and more...
      </p>
      <h3 className="contact-moon-mail-bottom-text">
        No spam! Only good stuff. Unsubscribe any
        time.
      </h3>
      <div className="contact-moon-mail-form-div">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="contact-moon-mail-form"
        >
          {errors.email && (
            <div className="email-error">
              {errors.email.message}
            </div>
          )}
          <div className="contact-moon-mail-input-and-btn-div">
            <label htmlFor="email"></label>
            <input
              {...register("email", {
                required: "Email is required",
              })}
              className="contact-email-input-field"
              id="email"
              type="text"
              placeholder="Enter e-mail..."
            />
            <button
              className="purple-btn"
              type="submit"
            >
              Sign up
            </button>
          </div>
          <div className="message-for-input">
            <p>{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MoonMailForm;
