/* AI HELPED WITH THIS */
/* Google, 2026. Google Gemini (Version 3.5 og 4). [Lokaliseret 01/12/2026] https://gemini.google.com/app */

"use client";
import Link from "next/link";
import { getHref } from "../utils/getHref";

export default function StoryblokButton({
  button_text,
  button,
}) {
  const href = getHref(button);

  if (!button_text || !href) return null;

  const isExternal = /^https?:\/\//.test(href);

  return (
    <div>
      {isExternal ? (
        <a
          className="yellow-btn"
          href={href}
          target={button?.target || "_blank"}
          rel="noopener noreferrer"
        >
          {button_text}
        </a>
      ) : (
        <Link className="yellow-btn" href={href}>
          {button_text}
        </Link>
      )}
    </div>
  );
}
