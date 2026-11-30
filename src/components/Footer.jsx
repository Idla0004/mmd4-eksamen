"use client";
import Link from "next/link";
import Image from "next/image";
import { useForm } from "react-hook-form";

const Footer = () => {
  const { register, handleSubmit } = useForm();
  const onSubmit = (data) => {};
  return (
    <footer>
      <div className="footer-content-section">
        <div className="footer-first-column footer-column">
          <Image
            src="/assets/logo.png"
            width={100}
            height={100}
            alt="logo"
          ></Image>
          <Link href={"/"}>CONTACT</Link>
          <Link href={"/"}>
            TERMS AND CONDITIONS
          </Link>
        </div>
        <div className="footer-second-column footer-column">
          <h3>SIGN UP TO MOON MAIL ♡</h3>
          <div className="moon-mail-form-div">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="form-moon-mail"
            >
              <input
                {...register("e-mail")}
                className="email-input-field"
                name="e-mail"
                type="text"
              />
              <button type="submit">
                Sign up
              </button>
            </form>
          </div>
        </div>
        <div className="footer-third-column footer-column"></div>
      </div>
      <div className="footer-bottom-section">
        <p>
          Secure payment with all major credit
          cards with Stripe, Paypal or Klarna.
          <br />
          Photos by Mariia Snebjørk Damkjær, Mai
          Vanilli and Marie Joensen. Words, design
          and concept by Mariia Snebjørk Damkjær &
          friends. <br />
          Copyright © www.lobstermoontarot.com +
          www.strangecreativespacecrafts.com,
          Denmark 2022/2023/2024/2025/2026
        </p>
      </div>
    </footer>
  );
};

export default Footer;
