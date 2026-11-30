import { getStoryblokApi } from "@/lib/storyblok";
import "@/app/globals.css";

export default function StoryblokProvider({
  children,
}) {
  getStoryblokApi();
  return children;
}
