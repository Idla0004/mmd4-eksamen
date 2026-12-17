import StoryblokProvider from "@/components/StoryblokProvider";
import {
  Manufacturing_Consent,
  Roboto_Condensed,
} from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Suspense } from "react";
import Loading from "@/lib/loading";
import PopUpNewsletter from "@/components/popup/PopUpNewsletter";

const ManufacturingConsent =
  Manufacturing_Consent({
    variable: "--font-serif",
    weight: "400",
    subsets: ["latin"],
    preload: false,
  });

const RobotoCondensed = Roboto_Condensed({
  variable: "--font-sans",
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
  preload: false,
});

export const metadata = {
  title: "Strange Creative Space Crafts",
  description: "4th semester exam",
};

export default function RootLayout({ children }) {
  return (
    <StoryblokProvider>
      <html
        lang="en"
        className={`${ManufacturingConsent.variable} ${RobotoCondensed.variable} h-full antialiased`}
      >
        <body className="min-h-full flex flex-col">
          <div className="sticky-container">
            <Header />
          </div>
          <Suspense fallback={<Loading />}>
            {children}
          </Suspense>
          <PopUpNewsletter></PopUpNewsletter>
          <Footer />
        </body>
      </html>
    </StoryblokProvider>
  );
}
