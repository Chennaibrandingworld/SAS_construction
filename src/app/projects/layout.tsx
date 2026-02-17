// import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "../globals.css";

// const inter = Inter({ subsets: ["latin"] });

// // Dynamic Metadata
// export async function generateMetadata(): Promise<Metadata> {
//   try {
//     const res = await fetch(
//       "https://sasconstructions.in/api/api/metadata/impact-stories/",
//       {
//         next: { revalidate: 60 }, // ISR (revalidate every 60 sec)
//       }
//     );
//     const data = await res.json();

//     return {
//       title: data.title,
//       description: data.description,
//       keywords: data.keywords,
//       openGraph: {
//         title: data.og_title,
//         description: data.og_description,
//         url: data.og_url,
//         type: data.og_type,
//         siteName: data.og_site_name,
//         images: [
//           {
//             url: data.og_image_url,
//             width: data.og_image_width,
//             height: data.og_image_height,
//             alt: data.og_image_alt,
//           },
//         ],
//       },
//       twitter: {
//         card: data.twitter_card,
//         site: data.twitter_site,
//         title: data.twitter_title,
//         description: data.twitter_description,
//         images: [data.twitter_image],
//       },
//     };
//   } catch (error) {
//     console.error("Metadata fetch failed:", error);
//     return {
//       title: "Impact & Stories - CKIPS's Success in Transforming Education",
//       description:
//         "Discover the real-world impact of CKIPS's programs. Read success stories, case studies, and testimonials from schools, teachers, and students we have empowered.",
//     };
//   }
// }

// export default function ImpactLayout({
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

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({ subsets: ["latin"] });

// Dynamic Metadata
export async function generateMetadata(): Promise<Metadata> {
  try {
    const res = await fetch(
      "https://sasconstructions.in/api/api/metadata/impact-stories/",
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
      title: "Impact & Stories - CKIPS's Success in Transforming Education",
      description:
        "Discover the real-world impact of CKIPS's programs. Read success stories, case studies, and testimonials from schools, teachers, and students we have empowered.",
    };
  }
}

export default function ImpactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className={`min-h-screen bg-white ${inter.className}`}>
      {children}
    </main>
  );
}
