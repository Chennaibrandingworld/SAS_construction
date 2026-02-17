import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import WhatsAppFloatBtn from "./components/WhatsAppFloatBtn"; // Add this import

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// ✅ Dynamic Metadata from API
export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(
      "https://sasconstructions.in/api/api/metadata/home/",
      {
        next: { revalidate: 60 }, // cache for 60s (ISR)
      },
    );

    const data = await res.json();

    return {
      title: data.title || "SAS Constructions",
      description: data.description || "Building Excellence, Crafting Legacies",
      keywords: data.keywords,
      openGraph: {
        title: data.og_title || "SAS Constructions",
        description:
          data.og_description ||
          "Premier construction company delivering exceptional projects",
        url: data.og_url || "https://sasconstructions.com",
        type: data.og_type || "website",
        siteName: data.og_site_name || "SAS Constructions",
        images: [
          {
            url: data.og_image_url || "/images/og-image.jpg",
            width: data.og_image_width || 1200,
            height: data.og_image_height || 630,
            alt: data.og_image_alt || "SAS Constructions",
          },
        ],
      },

      twitter: {
        card: data.twitter_card || "summary_large_image",
        site: data.twitter_site || "@SASConst",
        title: data.twitter_title || "SAS Constructions",
        description:
          data.twitter_description || "Building Excellence, Crafting Legacies",
        images: [data.twitter_image || "/images/twitter-image.jpg"],
      },
    };
  } catch (error) {
    console.error("Metadata fetch failed:", error);
    return {
      title: "SAS Constructions",
      description: "Building Excellence",
    };
  }
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <Header />
        <main>{children}</main>
        <Footer />
        <WhatsAppFloatBtn /> {/* Add this component */}
      </body>
    </html>
  );
}
