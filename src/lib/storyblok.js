import COC from "@/components/home/coc/COC";
import FeaturedBlogPost from "@/components/home/featuredblog/FeaturedBlogPost";
import FreeTarotSpread from "@/components/home/freetarot/FreeTarotSpread";
import Hero from "@/components/home/hero/Hero";
import LobsterMoon from "@/components/home/lobstermoon/LobsterMoon";
import PersonalTarot from "@/components/home/personaltarot/PersonalTarot";
import TestimonialCard from "@/components/home/Testimonials/TestimonialCard";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import Page from "@/components/Page";
import PageWork from "@/components/PageWork";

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
    lobster_moon_section: LobsterMoon,
    coc_section: COC,
    featured_blog_section: FeaturedBlogPost,
    free_tarot_section: FreeTarotSpread,
  },
  apiOptions: {
    region: "eu",
  },
});
