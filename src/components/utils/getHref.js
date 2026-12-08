/* AI HJALP MED DETTE - Mistral */

export function getHref(link) {
  if (!link) return "";

  switch (link.linktype) {
    case "story": // internt link til en side i Storyblok
      return (
        `/${link.cached_url || ""}`.replace(
          /\/+$/,
          "",
        ) || "/"
      );
    case "url": // eksternt link
      return link.url || link.cached_url || "";
    case "email":
      return `mailto:${link.email}`;
    default:
      return link.cached_url || link.url || "";
  }
}
