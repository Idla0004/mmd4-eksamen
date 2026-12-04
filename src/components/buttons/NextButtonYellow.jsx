import Link from "next/link";

const NextButtonYellow = ({ href, title }) => {
  return (
    <Link className="yellow-btn" href={href}>
      {title}
    </Link>
  );
};

export default NextButtonYellow;
