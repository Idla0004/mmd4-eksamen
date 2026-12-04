import Link from "next/link";

const NextButtonWhite = ({ href, title }) => {
  return (
    <Link className="white-btn" href={href}>
      {title}
    </Link>
  );
};

export default NextButtonWhite;
