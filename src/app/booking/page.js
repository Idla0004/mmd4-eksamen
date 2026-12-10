import { Suspense } from "react";
import { connection } from "next/server";
import { getStoryblokApi } from "@/lib/storyblok";
import { StoryblokStory } from "@storyblok/react/rsc";
import Loading from "@/lib/loading";
import BookingInformation from "@/components/booking/BookingInformation";
import ContactFormSection from "@/components/contact/ContactFormSection";
import BookingSection from "@/components/booking/BookingSection";
import ContactSection from "@/components/booking/ContactSection";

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
    <main className="page booking-page">
      <Suspense fallback={<Loading />}>
        <BookingSection />
        <ContactSection />
        <StoryblokContent />
      </Suspense>
    </main>
  );
}
