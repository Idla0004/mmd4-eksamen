import Hero from "@/components/home/hero/Hero";
import PersonalTarot from "@/components/home/personaltarot/PersonalTarot";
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
  },
  apiOptions: {
    region: "eu",
  },
});
