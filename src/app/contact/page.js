import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import ContactForm from "@/components/contact/ContactForm";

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
      <ContactForm></ContactForm>
      <Suspense
        fallback={<p>loading content...</p>}
      >
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
