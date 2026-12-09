import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import AboutMariia from "@/components/work/about/AboutMariia";
import Bio from "@/components/work/bio/Bio";
import TarotOfferings from "@/components/work/tarotofferings/TarotOfferings";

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
      <AboutMariia></AboutMariia>
      <Bio></Bio>
      <Suspense
        fallback={<p>loading content...</p>}
      >
        {" "}
        <StoryblokContent />
      </Suspense>
      <TarotOfferings
        href={"/personal"}
        title={"personal tarot reading"}
      ></TarotOfferings>
    </main>
  );
}
