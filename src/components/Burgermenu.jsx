"use client";
import Link from "next/link";
import { useState } from "react";

export default function Burgermenu() {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div onClick={handleClick} className="burger">
      <span
        className={`${
          isOpen
            ? "burgerbtn"
            : "burgerbtn-open-one"
        }`}
      ></span>
      <span
        className={`${
          isOpen
            ? "burgerbtn"
            : "burgerbtn-open-two"
        }`}
      ></span>
      <span
        className={`${
          isOpen
            ? "burgerbtn"
            : "burgerbtn-open-hidden"
        }`}
      ></span>
      <div
        className={`${
          isOpen ? "hidden" : "dropdown-content"
        }`}
      >
        <Link href={"/"}>Home</Link>
        <Link href={"/"}>Work With Me</Link>
        <Link href={"/"}>
          Personal Tarot Reading
        </Link>
        <Link href={"/"}>The Blog</Link>
        <Link href={"/"}>Booking</Link>
        <Link href={"/"}>Contact</Link>
        <button className="close-button">
          X
        </button>
      </div>
    </div>
  );
}
