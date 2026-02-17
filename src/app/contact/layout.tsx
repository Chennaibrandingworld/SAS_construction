import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

// Dynamic Metadata
export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(
      "https://sasconstructions.in/api/api/metadata/contact-us/",
      {
        next: { revalidate: 60 }, // ISR (revalidate every 60 sec)
      },
    );
    const data = await res.json();

    return {
      title: data.title,
      description: data.description,
      keywords: data.keywords,
      openGraph: {
        title: data.og_title,
        description: data.og_description,
        url: data.og_url,
        type: data.og_type || "website",
        siteName: data.og_site_name,
        images: [
          {
            url: data.og_image_url,
            width: data.og_image_width,
            height: data.og_image_height,
            alt: data.og_image_alt,
          },
        ],
      },
      twitter: {
        card: data.twitter_card,
        site: data.twitter_site,
        title: data.twitter_title,
        description: data.twitter_description,
        images: [data.twitter_image],
      },
    };
  } catch (error) {
    console.error("Metadata fetch failed:", error);
    return {
      title:
        "Contact CKIPS - Get in Touch for Education Solutions & Partnerships",
      description:
        "Reach out to CKIPS Private Limited. Let's discuss how our education solutions, teacher training programs, and learning innovations can empower your institution",
    };
  }
}

// export default function ContactLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   return (
//     <html lang="en">
//       <body className={inter.className}>
//         <main className="min-h-screen bg-white">{children}</main>
//       </body>
//     </html>
//   );
// }
export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <main className="min-h-screen bg-white">{children}</main>;
}
