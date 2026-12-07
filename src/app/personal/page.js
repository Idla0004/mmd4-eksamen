import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import PersonalReading from "@/components/personal/PersonalReading";
import MyReadingStyle from "@/components/personal/MyReadingStyle";
import WhatIsTarot from "@/components/personal/WhatIsTarot";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/personal`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Personal() {
  return (
    <main className="page">
      <PersonalReading />
      <MyReadingStyle />
      <WhatIsTarot />
      <Suspense
        fallback={<p>loading content...</p>}
      >
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
