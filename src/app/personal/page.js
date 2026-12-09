import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import PersonalReading from "@/components/personal/PersonalReading";
import MyReadingStyle from "@/components/personal/reading style/MyReadingStyle";
import WhatIsTarot from "@/components/personal/what is tarot/WhatIsTarot";
import WhyGetATarot from "@/components/personal/why get a tarot reading/WhyGetATarot";
import TarotOfferings from "@/components/work/tarotofferings/TarotOfferings";
import FaceToFace from "@/components/personal/f2f tarot readings/FaceToFace";
import Loading from "@/lib/loading";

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
    <Suspense fallback={<Loading />}>
      <PersonalReading />
      <MyReadingStyle />
      <TarotOfferings
        href={"/booking"}
        title={"go to booking"}
      />
      <WhatIsTarot />
      <WhyGetATarot />
      <FaceToFace />
      
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
