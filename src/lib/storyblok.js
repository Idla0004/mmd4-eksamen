import PersonalTarot from "@/components/home/PersonalTarot";
import TestimonialCard from "@/components/home/Testimonials/TestimonialCard";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import Page from "@/components/Page";

import {
  apiPlugin,
  storyblokInit,
} from "@storyblok/react/rsc";

export const getStoryblokApi = storyblokInit({
  accessToken:
    process.env
      .NEXT_PUBLIC_STORYBLOK_DELIVERY_API_TOKEN,
  use: [apiPlugin],
  components: {
    page: Page,
    personal_tarot_section: PersonalTarot,
    testimonials: Testimonials,
    testimonial: TestimonialCard,
  },
  apiOptions: {
    region: "eu",
  },
});
