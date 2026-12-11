"use client";
import { useForm } from "react-hook-form";
import { useState } from "react";

const ContactForm = ({ title }) => {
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
      "Thank you for submitting your message ♡",
    );
    reset();
  };

  return (
    <div className="contact-div">
      <h2>{title}</h2>
      <div className="contact-form-div">
        <form
          className="contact-form"
          onSubmit={handleSubmit(onSubmit)}
        >
          {errors.firstname && (
            <div className="contact-firstname-error">
              {errors.firstname.message}
            </div>
          )}
          <div className="contact-form-names">
            <label htmlFor="firstname"></label>
            <input
              {...register("firstname", {
                required:
                  "Please enter your name.",
              })}
              className="contact-firstname-input-field"
              id="firstname"
              type="text"
              placeholder="First name"
            />
            <label htmlFor="lastname"></label>
            <input
              {...register("lastname")}
              className="contact-email-input-field"
              id="lastname"
              type="text"
              placeholder="Last name"
            />
          </div>
          <div className="contact-form-email-and-message">
            {errors.email && (
              <div className="contact-email-error">
                {errors.email.message}
              </div>
            )}
            <label htmlFor="email"></label>
            <input
              {...register("email", {
                required: "Email is required.",
              })}
              className="contact-email-input-field"
              id="email"
              type="text"
              placeholder="E-mail"
            />
            {errors.textmessage && (
              <div className="contact-email-error">
                {errors.textmessage.message}
              </div>
            )}
            <label htmlFor="textmessage"></label>
            <textarea
              {...register("textmessage", {
                required:
                  "Please write your message in the text field.",
              })}
              className="contact-email-input-field"
              id="textmessage"
              type="text"
              placeholder="Write your message here"
            />
          </div>
          <div className="contact-send-btn-div">
            <button
              className="purple-btn"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
        <div className="message-for-input">
          <p>{message}</p>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
