import Link from "next/link";
import Image from "next/image";
import Burgermenu from "./Burgermenu";

const Header = () => {
  return (
    <div className="header-wrapper">
      <header>
        <nav className="header">
          <Link className="header-img" href={"/"}>
            <Image
              src="/assets/logo.png"
              width={150}
              height={50}
              alt="logo"
            ></Image>
          </Link>
          <Link
            className="header-text"
            href={"/"}
          >
            Home
          </Link>
          <Link
            className="header-text"
            href={"/work"}
          >
            Work with me
          </Link>
          <Link
            className="header-text"
            href={"/personal"}
          >
            Personal tarot reading
          </Link>
          <Link
            className="header-text"
            href={"/blog"}
          >
            The Blog
          </Link>
          <Link
            className="header-text"
            href={"/booking"}
          >
            Booking
          </Link>
          <Link
            className="header-text"
            href={"/contact"}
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
