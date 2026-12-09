/* AI HELPED WITH THIS - MISTRAL */

"use client";
import Link from "next/link";
import { getHref } from "../utils/getHref";

export default function StoryblokButtonLight({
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
          className="purple-btn"
          href={href}
          target={button?.target || "_blank"}
          rel="noopener noreferrer"
        >
          {button_text}
        </a>
      ) : (
        <Link className="purple-btn" href={href}>
          {button_text}
        </Link>
      )}
    </div>
  );
}
