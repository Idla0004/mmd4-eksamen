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
      <Link
        className="burger-header-img"
        href={"/"}
      >
        <Image
          src="/assets/logo.png"
          width={191}
          height={373}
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
          <Link
            className="burger-menu-point"
            href={"/"}
          >
            Home
          </Link>
          <Link
            className="burger-menu-point"
            href={"/work"}
          >
            Work With Me
          </Link>
          <Link
            className="burger-menu-point"
            href={"/personal"}
          >
            Personal Tarot Reading
          </Link>
          <Link
            className="burger-menu-point"
            href={"/blog"}
          >
            The Blog
          </Link>
          <Link
            className="burger-menu-point"
            href={"/booking"}
          >
            Booking
          </Link>
          <Link
            className="burger-menu-point"
            href={"/contact"}
          >
            Contact
          </Link>
        </div>
      </div>
    </div>
  );
}
