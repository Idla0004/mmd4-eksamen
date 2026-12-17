"use client";
import Link from "next/link";
import Image from "next/image";
import Burgermenu from "./Burgermenu";

import { usePathname } from "next/navigation";
import { useRef } from "react";

const Header = () => {
  const pathname = usePathname();

  const linkRefs = useRef({});

  return (
    <div className="header-wrapper">
      <header>
        <nav className="header">
          <Link className="header-img" href={"/"}>
            <Image
              src="/assets/logo.png"
              width={191}
              height={373}
              alt="The Strange Creative SpaceCraft logo"
            ></Image>
          </Link>
          <Link
            className={`${pathname === "/" ? "header-active" : "header-text"}`}
            href={"/"}
            ref={(el) =>
              (linkRefs.current["/"] = el)
            }
          >
            Home
          </Link>
          <Link
            className={`${pathname === "/work" ? "header-active" : "header-text"}`}
            href={"/work"}
            ref={(el) =>
              (linkRefs.current["/work"] = el)
            }
          >
            Work with me
          </Link>
          <Link
            className={`${pathname === "/personal" ? "header-active" : "header-text"}`}
            href={"/personal"}
            ref={(el) =>
              (linkRefs.current["/personal"] = el)
            }
          >
            Personal tarot reading
          </Link>
          <Link
            className={`${pathname === "/blog" ? "header-active" : "header-text"}`}
            href={"/blog"}
            ref={(el) =>
              (linkRefs.current["/blog"] = el)
            }
          >
            The Blog
          </Link>
          <Link
            className={`${pathname === "/booking" ? "header-active" : "header-text"}`}
            href={"/booking"}
            ref={(el) =>
              (linkRefs.current["/booking"] = el)
            }
          >
            Booking
          </Link>
          <Link
            className={`${pathname === "/contact" ? "header-active" : "header-text"}`}
            href={"/contact"}
            ref={(el) =>
              (linkRefs.current["/contact"] = el)
            }
          >
            Contact
          </Link>
        </nav>
        <Burgermenu />
      </header>
    </div>
  );
};

export default Header;
