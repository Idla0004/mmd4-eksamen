import Link from "next/link";

const NextButtonPurple = ({ href, title }) => {
  return (
    <Link className="white-btn" href={href}>
      {title}
    </Link>
  );
};

export default NextButtonPurple;
