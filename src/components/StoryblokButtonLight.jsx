/* AI HJALP MED DETTE KOMPONENT */

export default function StoryblokButtonLight({
  button_text,
  button,
}) {
  const href = button?.url;

  if (!button_text && !href) return null;

  const handleClick = () => {
    if (!href) return;
    if (
      button?.link === "url" ||
      href.startWith("http")
    ) {
      window.open(
        href,
        button?.target || "_self",
        "noopener,noreferrer",
      );
    } else {
      window.location.href = href.startWith("/")
        ? href
        : `/${href}`;
    }
  };
  return (
    <div>
      <button
        className="white-btn"
        type="button"
        onClick={handleClick}
      >
        {button_text}
      </button>
    </div>
  );
}
