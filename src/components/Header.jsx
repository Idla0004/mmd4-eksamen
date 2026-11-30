import Link from "next/link";

const Header = () => {
  return (
    <header>
      <nav className="header">
        <Link href={"/"}>Logo</Link>
        <Link className="header-text" href={"/"}>
          Home
        </Link>
        <Link className="header-text" href={"/"}>
          Work with me
        </Link>
        <Link className="header-text" href={"/"}>
          Personal tarot reading
        </Link>
        <Link className="header-text" href={"/"}>
          The Blog
        </Link>
        <Link className="header-text" href={"/"}>
          Booking
        </Link>
        <Link className="header-text" href={"/"}>
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Header;
