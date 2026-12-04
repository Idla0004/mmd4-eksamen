import Hero from "@/components/home/hero/Hero";
import PersonalTarot from "@/components/home/personaltarot/PersonalTarot";
import TestimonialCard from "@/components/home/Testimonials/TestimonialCard";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import WorkCards from "@/components/home/WorkWithMe/WorkCards";
import WorkDialogBox from "@/components/home/WorkWithMe/WorkDialogBox";
import WorkWithMe from "@/components/home/WorkWithMe/WorkWithMe";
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
    hero_section: Hero,
    testimonials: Testimonials,
    testimonial: TestimonialCard,
    work_with_me: WorkWithMe,
    work_card: WorkCards,
    work_dialog_box: WorkDialogBox,
  },
  apiOptions: {
    region: "eu",
  },
});
