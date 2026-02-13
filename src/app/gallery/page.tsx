"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import Image from "next/image";

// Define types
interface GalleryItem {
  id: number;
  image: string;
  name: string;
  category: string;
  created_at?: string;
}

export default function GalleryPage() {
  const [activeGallery, setActiveGallery] = useState("all");
  const [galleryData, setGalleryData] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Fetch gallery data from API
    const fetchGalleryData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(
          "https://sasconstructions.in/api/gallery/",
          {
            headers: {
              Accept: "application/json",
              "Content-Type": "application/json",
            },
            // Add cache control if needed
            // cache: 'no-cache',
          },
        );

        if (!response.ok) {
          throw new Error(`Failed to fetch gallery data: ${response.status}`);
        }

        const data = await response.json();
        setGalleryData(data);
      } catch (error) {
        console.error("Error fetching gallery data:", error);
        setError("Failed to load gallery images. Please try again later.");

        // Fallback to sample data if API fails
        const fallbackData: GalleryItem[] = [
          {
            id: 2,
            name: "Ckips",
            category: "school",
            image:
              "https://sasconstructions.in/api/media/gallery/SCHOOL_IMAGE._2webp.webp",
          },
          {
            id: 3,
            name: "Arun",
            category: "student",
            image: "https://sasconstructions.in/api/media/gallery/student.jpg",
          },
          {
            id: 4,
            name: "Teachers",
            category: "training",
            image: "https://sasconstructions.in/api/media/gallery/teachers.jpg",
          },
          {
            id: 5,
            name: "Buildings & Classrooms",
            category: "infrastructure",
            image:
              "https://sasconstructions.in/api/media/gallery/Buildings__Classrooms.jpg",
          },
        ];
        setGalleryData(fallbackData);
      } finally {
        setLoading(false);
      }
    };

    fetchGalleryData();
  }, []);

  // Get unique categories from API data
  const categories = [
    "all",
    ...Array.from(new Set(galleryData.map((item) => item.category))),
  ];

  const filteredGallery =
    activeGallery === "all"
      ? galleryData
      : galleryData.filter((image) => image.category === activeGallery);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
          <p className="text-white text-lg">Loading Gallery Images...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-gray-900 to-orange-900 text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-orange-500/20 rounded-full"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-yellow-500/20 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-red-500/20 rounded-full"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Construction{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
              Gallery
            </span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Showcasing our excellence in construction, innovation, and project
            delivery
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Construction Gallery */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Construction Gallery
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Visual documentation of our construction progress, techniques, and
              finished projects
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700 text-center">
              <p>{error}</p>
              <p className="text-sm mt-1">Showing cached/fallback data</p>
            </div>
          )}

          {/* Gallery Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveGallery(category)}
                className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
                  activeGallery === category
                    ? "bg-gradient-to-r from-orange-600 to-yellow-600 text-white shadow-lg"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-md"
                }`}
              >
                {category === "all"
                  ? "All Photos"
                  : category.charAt(0).toUpperCase() + category.slice(1)}
              </button>
            ))}
          </div>

          {/* Gallery Grid */}
          {filteredGallery.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-24 h-24 mx-auto mb-4 flex items-center justify-center rounded-full bg-gray-100">
                <svg
                  className="w-12 h-12 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                No images found
              </h3>
              <p className="text-gray-600">
                No gallery images available for the selected category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredGallery.map((image) => (
                <div key={image.id} className="relative group cursor-pointer">
                  <div className="aspect-square bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl overflow-hidden">
                    <Image
                      src={image.image}
                      alt={image.name}
                      width={500}
                      height={500}
                      className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
                      // Add unoptimized if images are from external domains
                      unoptimized={image.image.includes("sasconstructions.in")}
                      onError={(e) => {
                        // Handle broken images
                        const target = e.target as HTMLImageElement;
                        target.src = "/images/placeholder.jpg";
                      }}
                    />
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 rounded-xl flex items-end p-4">
                    <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-semibold mb-1">{image.name}</p>
                      <p className="text-sm opacity-90 capitalize">
                        {image.category}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Refresh Button */}
          <div className="text-center mt-12">
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-lg transition-colors duration-300"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Refresh Gallery
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
