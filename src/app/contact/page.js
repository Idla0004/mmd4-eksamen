import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import ContactFormSection from "@/components/contact/ContactFormSection";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/contact`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Contact() {
  return (
    <main className="page">
      <ContactFormSection></ContactFormSection>
      <Suspense
        fallback={<p>loading content...</p>}
      >
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
