import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import Loading from "@/lib/loading";
import BookingCalendar from "@/components/booking/BookingCalendar";

async function StoryblokContent() {
  await connection();
  const storyblokApi = getStoryblokApi();
  const { data } = await storyblokApi.get(
    `cdn/stories/booking`,
    {
      version: "draft",
    },
  );

  return <StoryblokStory story={data.story} />;
}

export default function Booking() {
  return (
    <main className="page">
      <Suspense fallback={<Loading />}>
        <BookingCalendar />
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
