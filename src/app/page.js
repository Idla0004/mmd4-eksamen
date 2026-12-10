import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import Loading from "@/lib/loading";
import PopUpNewsletter from "@/components/popup/PopUpNewsletter";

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
    <main className="page">
      <Suspense fallback={<Loading />}>
        <StoryblokContent />
      </Suspense>
      <PopUpNewsletter></PopUpNewsletter>
    </main>
  );
}
