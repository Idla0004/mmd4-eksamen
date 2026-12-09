import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import AboutMariia from "@/components/work/about/AboutMariia";
import Bio from "@/components/work/bio/Bio";
import TarotOfferings from "@/components/work/tarotofferings/TarotOfferings";
import Loading from "@/lib/loading";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/work`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Work() {
  return (
    <main className="page">
      <Suspense fallback={<Loading />}>
        <AboutMariia></AboutMariia>
        <Bio></Bio> <StoryblokContent />
        
      
      <TarotOfferings
        href={"/personal"}
        title={"personal tarot reading"}
      ></TarotOfferings>
</Suspense>
    </main>
  );
}
