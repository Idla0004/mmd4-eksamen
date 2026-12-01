import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/home`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Home() {
  return (
    <div className="page">
      <Suspense
        fallback={<p>loading content...</p>}
      >
        <StoryblokContent />
        <button className="yellow-btn">
          read more
        </button>{" "}
        <button className="purple-btn">
          read more
        </button>
        <button className="white-btn">
          read more
        </button>
      </Suspense>
    </div>
  );
}
