"use client";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";
import { FaInstagram } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { useState } from "react";

const Footer = () => {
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
      "Thank you for signing up to the moon mail!",
    );
    reset();
  };
  return (
    <div className="footer-wrapper">
      <footer>
        <div className="footer-content-section">
          <div className="footer-first-column footer-column">
            <Image
              className="footer-logo"
              src="/assets/logo.png"
              width={120}
              height={120}
              alt="image of the logo for Strange Creative Space Crafts"
            ></Image>
            <Link
              className="footer-link"
              href={"/contact"}
            >
              CONTACT
            </Link>
            <Link
              className="footer-link"
              target="_blank"
              href={
                "https://www.strangecreativespacecrafts.com/terms-conditions"
              }
            >
              TERMS AND CONDITIONS
            </Link>
          </div>
          <div className="footer-second-column footer-column">
            <h3>SIGN UP TO MOON MAIL ♡</h3>
            <p>
              No spam! Only good stuff.
              <br />
              Unsubscribe any time.
            </p>
            <div className="moon-mail-form-div">
              <form
                onSubmit={handleSubmit(onSubmit)}
                className="form-moon-mail"
              >
                <label htmlFor="email"></label>
                <input
                  {...register("email", {
                    required: "Email is required",
                  })}
                  className="email-input-field"
                  id="email"
                  type="text"
                  placeholder="Enter e-mail..."
                />
                {errors.email && (
                  <div className="email-error">
                    {errors.email.message}
                  </div>
                )}
                <button type="submit">
                  Sign up
                </button>
              </form>
              <div className="message-for-input">
                <p>{message}</p>
              </div>
            </div>
          </div>
          <div className="footer-third-column footer-column">
            <Link
              className="links-social"
              href={
                "https://www.instagram.com/youluckydevil_tarot/"
              }
              target="_blank"
            >
              <FaInstagram></FaInstagram>
              Mariia Snebjørk Damkjær
            </Link>
            <Link
              className="links-social"
              href={
                "https://www.instagram.com/copenhagenoccultclub"
              }
              target="_blank"
            >
              <FaInstagram></FaInstagram>
              Copenhagen Occult Club
            </Link>

            <Link
              className="links-social"
              href={
                "https://www.facebook.com/people/Copenhagen-Occult-Club/61558868744378/"
              }
              target="_blank"
            >
              <FaFacebook></FaFacebook>
              Copenhagen Occult Club
            </Link>
          </div>
        </div>
        <div className="footer-bottom-section">
          <p className="footer-bottom-info">
            Secure payment with all major credit
            cards with Stripe, Paypal or Klarna.
            <br />
            Photos by Mariia Snebjørk Damkjær, Mai
            Vanilli and Marie Joensen. Words,
            design and concept by Mariia Snebjørk
            Damkjær & friends. <br />
            Copyright © www.lobstermoontarot.com +
            www.strangecreativespacecrafts.com,
            Denmark 2022/2023/2024/2025/2026
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
