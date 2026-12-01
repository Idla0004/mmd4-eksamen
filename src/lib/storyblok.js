import PersonalTarot from "@/components/home/PersonalTarot";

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
    personal_tarot_section: PersonalTarot,
  },
  apiOptions: {
    region: "eu",
  },
});
