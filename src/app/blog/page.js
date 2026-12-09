import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import TheBlog from "@/components/blog/about_the_blog/TheBlog";
import Loading from "@/lib/loading";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/blog`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Blog() {
  return (
    <main className="page">
      <Suspense fallback={<Loading />}>
        <TheBlog></TheBlog>
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
