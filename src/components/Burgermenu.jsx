"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

export default function Burgermenu() {
  const [isOpen, setIsOpen] = useState(true);
  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  return (
    <div className="burger-header">
      <Link className="header-img" href={"/"}>
        <Image
          src="/assets/logo.png"
          width={80}
          height={50}
          alt="logo"
        ></Image>
      </Link>
      <div
        onClick={handleClick}
        className="burger"
      >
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
              : "burgerbtn-hidden"
          }`}
        ></span>
        <span
          className={`${
            isOpen
              ? "burgerbtn"
              : "burgerbtn-open-three"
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
        </div>
      </div>
    </div>
  );
}
