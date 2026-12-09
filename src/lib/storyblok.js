import COC from "@/components/home/coc/COC";
import FeaturedBlogPost from "@/components/home/featuredblog/FeaturedBlogPost";
import FreeTarotSpread from "@/components/home/freetarot/FreeTarotSpread";
import Hero from "@/components/home/hero/Hero";
import LobsterMoon from "@/components/home/lobstermoon/LobsterMoon";
import PersonalTarot from "@/components/home/personaltarot/PersonalTarot";
import TestimonialCard from "@/components/home/Testimonials/TestimonialCard";
import Testimonials from "@/components/home/Testimonials/Testimonials";
import WorkCards from "@/components/home/WorkWithMe/WorkCards";
import WorkDialogBox from "@/components/home/WorkWithMe/WorkDialogBox";
import WorkWithMe from "@/components/home/WorkWithMe/WorkWithMe";
import BlogPage from "@/components/page_components/BlogPage";
import Page from "@/components/page_components/Page";
import WorkPage from "@/components/page_components/WorkPage";
import GuestBloggers from "@/components/blog/guest_bloggers/GuestBloggers";
import GuestBloggerCard from "@/components/blog/guest_bloggers/GuestBloggerCard";
import BlogPostSection from "@/components/blog/blogposts/BlogPostSection";
import BlogPost from "@/components/blog/blogposts/BlogPost";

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
    work: WorkPage,
    blog: BlogPage,
    personal_tarot_section: PersonalTarot,
    hero_section: Hero,
    testimonials: Testimonials,
    testimonial: TestimonialCard,
    work_with_me: WorkWithMe,
    work_card: WorkCards,
    work_dialog_box: WorkDialogBox,
    lobster_moon_section: LobsterMoon,
    coc_section: COC,
    featured_blog_section: FeaturedBlogPost,
    free_tarot_section: FreeTarotSpread,
    guest_blogger_section: GuestBloggers,
    guest_blogger: GuestBloggerCard,
    blog_post_section: BlogPostSection,
    blog_post: BlogPost,
  },
  apiOptions: {
    region: "eu",
  },
});
