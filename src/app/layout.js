import StoryblokProvider from "@/components/StoryblokProvider";
import {
  Manufacturing_Consent,
  Roboto_Condensed,
} from "next/font/google";
import "./globals.css";
import "./custom.css";
import "./kia.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const ManufacturingConsent =
  Manufacturing_Consent({
    variable: "--font-manufacturing-consent",
    weight: "400",
    subsets: ["latin"],
  });

const RobotoCondensed = Roboto_Condensed({
  variable: "--font-roboto-condensed",
  weight: ["300", "400", "600", "700"],
  subsets: ["latin"],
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
          <Header />
          {children}
          <Footer />
        </body>
      </html>
    </StoryblokProvider>
  );
}
