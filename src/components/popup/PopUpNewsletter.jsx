"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { useEffect } from "react";
import { IoMdClose } from "react-icons/io";

const PopUpNewsletter = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [message, setMessage] = useState("");
  const [isOpen, setIsOpen] = useState(false);

  /* AI HELPED WITH THIS */
  /* Reference: Microsoft, 2026. Copilot (baseret på GPT-6 Luna) [Lokaliseret 11/12/2026] */
  useEffect(() => {
    if (
      sessionStorage.getItem(
        "newsletter-popup-shown",
      )
    )
      return;

    const timer = setTimeout(() => {
      sessionStorage.setItem(
        "newsletter-popup-shown",
        "true",
      );
      setIsOpen(true);
    }, 10_000);

    return () => clearTimeout(timer);
  }, []);
  /*************/

  if (!isOpen) return null;

  const onSubmit = (data) => {
    console.log(data);
    setMessage(
      "Thank you for signing up for the moon mail ♡",
    );
    reset();
  };

  return (
    <section className="popover-wrapper-div">
      <div
        className="popover-div"
        id="popover-div"
      >
        <button
          className="purple-btn popover-newletter-btn"
          type="button"
          onClick={() => setIsOpen(false)}
        >
          <IoMdClose></IoMdClose>
        </button>
        <div className="newsletter-popover">
          <h2>
            Sign up for the Lobster Moon Mail
          </h2>
          <p>No spam - only good stuff!</p>
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="popup-moon-mail-form"
          >
            {errors.email && (
              <div className="email-error">
                {errors.email.message}
              </div>
            )}
            <label htmlFor="email"></label>
            <input
              {...register("email", {
                required: "Email is required",
              })}
              className="popup-email-input-field"
              id="email"
              type="text"
              placeholder="Enter e-mail..."
            ></input>
            <div>
              <button
                className="purple-btn popover-newsletter-signup-btn"
                type="submit"
              >
                sign up
              </button>
            </div>
            <div className="message-for-input">
              <p>{message}</p>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PopUpNewsletter;
