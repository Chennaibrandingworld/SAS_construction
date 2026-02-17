// "use client";

// import Link from "next/link";
// import { useState, useEffect } from "react";
// import Image from "next/image";

// // Define types for your API responses
// interface GalleryItem {
//   id: number;
//   image: string;
//   name: string;
//   category: string;
// }

// interface Project {
//   id: number;
//   title: string;
//   description: string;
//   location: string;
//   duration: string;
//   status: string;
//   image: string;
// }

// export default function ImpactPage() {
//   const [activeGallery, setActiveGallery] = useState("all");
//   const [galleryData, setGalleryData] = useState<GalleryItem[]>([]);
//   const [projectsData, setProjectsData] = useState<Project[]>([]);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     // Fetch gallery data
//     const fetchGalleryData = async () => {
//       try {
//         const response = await fetch(
//           "https://sasconstructions.in/api/api/gallery/",
//         );
//         const data = await response.json();
//         setGalleryData(data);
//       } catch (error) {
//         console.error("Error fetching gallery data:", error);
//       }
//     };

//     // Fetch projects data
//     const fetchProjectsData = async () => {
//       try {
//         const response = await fetch(
//           "https://sasconstructions.in/api/api/projects/",
//         );
//         const data = await response.json();
//         setProjectsData(data);
//       } catch (error) {
//         console.error("Error fetching projects data:", error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchGalleryData();
//     fetchProjectsData();
//   }, []);

// const constructionProjects = [
//   {
//     title: "Commercial Complex - Sky Tower",
//     description:
//       "A state-of-the-art 25-story commercial complex featuring modern architecture, sustainable design, and smart building technology.",
//     image: "/images/project1.jpg",
//     specs: [
//       "25 Floors | 350,000 sq.ft",
//       "LEED Platinum Certified",
//       "Smart Building Automation",
//       "Underground Parking - 500 slots",
//       "Green Roof & Solar Panels",
//     ],
//     duration: "24 Months",
//     location: "Downtown Business District",
//     status: "Completed",
//   },
//   {
//     title: "Residential Apartment - Urban Heights",
//     description:
//       "Luxury residential complex with premium amenities, panoramic views, and community-focused living spaces.",
//     image: "/images/project2.jpg",
//     specs: [
//       "150 Luxury Apartments",
//       "Swimming Pool & Gym",
//       "Landscaped Gardens",
//       "24/7 Security & CCTV",
//       "Children's Play Area",
//     ],
//     duration: "30 Months",
//     location: "Prime Residential Zone",
//     status: "Ongoing",
//   },
//   {
//     title: "Industrial Warehouse Complex",
//     description:
//       "Modern industrial facility with advanced logistics, storage solutions, and efficient operational layout.",
//     image: "/images/project3.jpg",
//     specs: [
//       "100,000 sq.ft Warehouse",
//       "Advanced Logistics System",
//       "Climate Controlled Storage",
//       "Loading Docks - 20 bays",
//       "Fire Safety Certified",
//     ],
//     duration: "18 Months",
//     location: "Industrial Corridor",
//     status: "Completed",
//   },
// ];

//   const constructionStats = [
//     { number: "150+", label: "Projects Completed" },
//     { number: "25M+", label: "Square Feet Built" },
//     { number: "98%", label: "Client Satisfaction" },
//     { number: "15+", label: "Years Experience" },
//   ];

//   // Get unique categories from API data
//   const categories = [
//     "all",
//     ...Array.from(new Set(galleryData.map((item) => item.category))),
//   ];

//   const filteredGallery =
//     activeGallery === "all"
//       ? galleryData
//       : galleryData.filter((image) => image.category === activeGallery);

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-900">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-orange-500 mx-auto mb-4"></div>
//           <p className="text-white text-lg">Loading Construction Projects...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-gray-900 to-orange-900 text-white py-20 md:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-black/40"></div>
//         <div className="absolute top-0 left-0 w-full h-full">
//           <div className="absolute top-10 left-10 w-20 h-20 bg-orange-500/20 rounded-full"></div>
//           <div className="absolute top-1/4 right-20 w-16 h-16 bg-yellow-500/20 rounded-full"></div>
//           <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-red-500/20 rounded-full"></div>
//         </div>
//         <div className="container mx-auto px-4 text-center relative z-10">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//             Construction{" "}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
//               Portfolio
//             </span>
//           </h1>
//           <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
//             Showcasing our excellence in construction, innovation, and project
//             delivery
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mt-8"></div>
//         </div>
//       </section>

//       {/* Construction Stats */}
//       <section className="py-16 bg-gray-800 text-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
//             {constructionStats.map((stat, index) => (
//               <div key={index} className="text-center">
//                 <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2">
//                   {stat.number}
//                 </div>
//                 <div className="text-gray-300">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Featured Projects */}
//       <section className="py-16 md:py-24 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Featured Construction Projects
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Explore our portfolio of successful construction projects across
//               various sectors
//             </p>
//           </div>

//           <div className="space-y-16">
//             {constructionProjects.map((project, index) => (
//               <div
//                 key={index}
//                 className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
//               >
//                 <div
//                   className={`relative rounded-2xl overflow-hidden ${
//                     index % 2 === 1 ? "lg:order-2" : ""
//                   }`}
//                 >
//                   <div
//                     className="aspect-video bg-gradient-to-br from-orange-500 to-yellow-600 rounded-2xl flex items-center justify-center text-white relative overflow-hidden"
//                     style={{
//                       backgroundImage: `url(${project.image})`,
//                       backgroundSize: "cover",
//                       backgroundPosition: "center",
//                     }}
//                   >
//                     <div className="absolute top-4 right-4">
//                       <span
//                         className={`px-3 py-1 rounded-full text-sm font-semibold ${
//                           project.status === "Completed"
//                             ? "bg-green-500 text-white"
//                             : "bg-orange-500 text-white"
//                         }`}
//                       >
//                         {project.status}
//                       </span>
//                     </div>
//                     <div className="text-center p-8 bg-black/50 rounded-xl">
//                       <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
//                         <svg
//                           className="w-8 h-8"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-4 0H9m4 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v12m4 0V9m0 12h4m-4 0V9m4 0h2m-2 0V5a2 2 0 012-2h2a2 2 0 012 2v4m-4 0v12m4-12v12"
//                           ></path>
//                         </svg>
//                       </div>
//                       <p className="text-lg font-semibold">{project.title}</p>
//                       <p className="text-sm opacity-80 mt-2">
//                         {project.duration} • {project.location}
//                       </p>
//                     </div>
//                   </div>
//                 </div>

//                 <div className={index % 2 === 1 ? "lg:order-1" : ""}>
//                   <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
//                     {project.title}
//                   </h3>
//                   <p className="text-gray-600 mb-6 leading-relaxed">
//                     {project.description}
//                   </p>

//                   <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
//                     <h4 className="text-lg font-semibold text-orange-800 mb-3">
//                       Project Specifications:
//                     </h4>
//                     <ul className="space-y-2">
//                       {project.specs.map((spec, specIndex) => (
//                         <li key={specIndex} className="flex items-start">
//                           <svg
//                             className="w-5 h-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0"
//                             fill="none"
//                             stroke="currentColor"
//                             viewBox="0 0 24 24"
//                           >
//                             <path
//                               strokeLinecap="round"
//                               strokeLinejoin="round"
//                               strokeWidth="2"
//                               d="M5 13l4 4L19 7"
//                             ></path>
//                           </svg>
//                           <span className="text-gray-700">{spec}</span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   <button className="bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
//                     View Project Details
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Construction Gallery */}
//       <section className="py-16 md:py-24 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Construction Gallery
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Visual documentation of our construction progress, techniques, and
//               finished projects
//             </p>
//           </div>

//           {/* Gallery Filter */}
//           <div className="flex flex-wrap justify-center gap-4 mb-8">
//             {categories.map((category) => (
//               <button
//                 key={category}
//                 onClick={() => setActiveGallery(category)}
//                 className={`px-5 py-2 rounded-full font-medium transition-all duration-300 ${
//                   activeGallery === category
//                     ? "bg-gradient-to-r from-orange-600 to-yellow-600 text-white shadow-lg"
//                     : "bg-gray-100 text-gray-700 hover:bg-gray-200 shadow-md"
//                 }`}
//               >
//                 {category === "all"
//                   ? "All Photos"
//                   : category.charAt(0).toUpperCase() + category.slice(1)}
//               </button>
//             ))}
//           </div>

//           {/* Gallery Grid */}
//           <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
//             {filteredGallery.map((image) => (
//               <div key={image.id} className="relative group cursor-pointer">
//                 <div className="aspect-square bg-gradient-to-br from-orange-400 to-yellow-500 rounded-xl overflow-hidden">
//                   <Image
//                     src={image.image}
//                     alt={image.name}
//                     width={500}
//                     height={500}
//                     className="w-full h-full object-cover rounded-xl transition-transform duration-300 group-hover:scale-110"
//                   />
//                 </div>

//                 <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 rounded-xl flex items-end p-4">
//                   <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <p className="font-semibold mb-1">{image.name}</p>
//                     <p className="text-sm opacity-90 capitalize">
//                       {image.category}
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Safety & Quality Section */}
//       <section className="py-16 md:py-24 bg-gray-800 text-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div>
//               <h2 className="text-3xl md:text-4xl font-bold mb-6">
//                 Commitment to{" "}
//                 <span className="text-orange-400">Safety & Quality</span>
//               </h2>
//               <p className="text-gray-300 mb-6 text-lg leading-relaxed">
//                 Our construction philosophy prioritizes safety, quality, and
//                 sustainability in every project we undertake.
//               </p>
//               <div className="space-y-4">
//                 <div className="flex items-start">
//                   <svg
//                     className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M5 13l4 4L19 7"
//                     ></path>
//                   </svg>
//                   <div>
//                     <h4 className="font-semibold text-white">
//                       Zero Accident Policy
//                     </h4>
//                     <p className="text-gray-400">
//                       Rigorous safety protocols and continuous training
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-start">
//                   <svg
//                     className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M5 13l4 4L19 7"
//                     ></path>
//                   </svg>
//                   <div>
//                     <h4 className="font-semibold text-white">
//                       Quality Assurance
//                     </h4>
//                     <p className="text-gray-400">
//                       ISO certified processes and quality control
//                     </p>
//                   </div>
//                 </div>
//                 <div className="flex items-start">
//                   <svg
//                     className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M5 13l4 4L19 7"
//                     ></path>
//                   </svg>
//                   <div>
//                     <h4 className="font-semibold text-white">
//                       Sustainable Construction
//                     </h4>
//                     <p className="text-gray-400">
//                       Eco-friendly materials and green building practices
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="space-y-4">
//                 <div className="bg-gray-700 p-6 rounded-xl text-center">
//                   <div className="text-2xl font-bold text-orange-400 mb-2">
//                     500+
//                   </div>
//                   <div className="text-gray-300">Safety Trained Workers</div>
//                 </div>
//                 <div className="bg-gray-700 p-6 rounded-xl text-center">
//                   <div className="text-2xl font-bold text-orange-400 mb-2">
//                     ISO 9001
//                   </div>
//                   <div className="text-gray-300">Quality Certified</div>
//                 </div>
//               </div>
//               <div className="space-y-4 mt-8">
//                 <div className="bg-gray-700 p-6 rounded-xl text-center">
//                   <div className="text-2xl font-bold text-orange-400 mb-2">
//                     0
//                   </div>
//                   <div className="text-gray-300">Major Incidents</div>
//                 </div>
//                 <div className="bg-gray-700 p-6 rounded-xl text-center">
//                   <div className="text-2xl font-bold text-orange-400 mb-2">
//                     LEED
//                   </div>
//                   <div className="text-gray-300">Green Building Certified</div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-yellow-700 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6">
//             Start Your Construction Project
//           </h2>
//           <p className="text-xl mb-10 max-w-3xl mx-auto">
//             Let&apos;s build something extraordinary together. Contact us for
//             your construction needs.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-6">
//             <Link href="/contact">
//               <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                 Start a Project
//               </button>
//             </Link>
//             <Link href="/projects">
//               <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
//                 View All Projects
//               </button>
//             </Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }

"use client";

import Link from "next/link";
import { useState } from "react";
import Image from "next/image";

// Import static data
// import galleryData from "@/data/gallery.json";
import projectsData from "../data/projects.json";

// Define types
interface GalleryItem {
  id: number;
  image: string;
  name: string;
  category: string;
}

interface Project {
  id: number;
  title: string;
  description: string;
  location: string;
  duration: string;
  status: string;
  image: string;
  specs: string[];
}

export default function ImpactPage() {
  const [activeGallery, setActiveGallery] = useState("all");

  const constructionProjects = projectsData as Project[];
  // const galleryItems = galleryData as GalleryItem[];

  const constructionStats = [
    { number: "150+", label: "Projects Completed" },
    { number: "25M+", label: "Square Feet Built" },
    { number: "98%", label: "Client Satisfaction" },
    { number: "15+", label: "Years Experience" },
  ];

  // Get unique categories from static data
  // const categories = [
  //   "all",
  //   ...Array.from(new Set(galleryItems.map((item) => item.category))),
  // ];

  // const filteredGallery =
  //   activeGallery === "all"
  //     ? galleryItems
  //     : galleryItems.filter((image) => image.category === activeGallery);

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
              Portfolio
            </span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Showcasing our excellence in construction, innovation, and project
            delivery
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-yellow-400 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Construction Stats */}
      <section className="py-16 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {constructionStats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-orange-400 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-300">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Featured Construction Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Explore our portfolio of successful construction projects across
              various sectors
            </p>
          </div>

          <div className="space-y-16">
            {constructionProjects.map((project, index) => (
              <div
                key={project.id}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center"
              >
                <div
                  className={`relative rounded-2xl overflow-hidden ${
                    index % 2 === 1 ? "lg:order-2" : ""
                  }`}
                >
                  <div
                    className="aspect-video bg-gradient-to-br from-orange-500 to-yellow-600 rounded-2xl flex items-center justify-center text-white relative overflow-hidden"
                    style={{
                      backgroundImage: `url(${project.image})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="absolute top-4 right-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          project.status === "Completed"
                            ? "bg-green-500 text-white"
                            : "bg-orange-500 text-white"
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>
                    <div className="text-center p-8 bg-black/50 rounded-xl">
                      <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                        <svg
                          className="w-8 h-8"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-4 0H9m4 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v12m4 0V9m0 12h4m-4 0V9m4 0h2m-2 0V5a2 2 0 012-2h2a2 2 0 012 2v4m-4 0v12m4-12v12"
                          ></path>
                        </svg>
                      </div>
                      <p className="text-lg font-semibold">{project.title}</p>
                      <p className="text-sm opacity-80 mt-2">
                        {project.duration} • {project.location}
                      </p>
                    </div>
                  </div>
                </div>

                <div className={index % 2 === 1 ? "lg:order-1" : ""}>
                  <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {project.description}
                  </p>

                  <div className="bg-orange-50 border border-orange-100 rounded-xl p-4 mb-6">
                    <h4 className="text-lg font-semibold text-orange-800 mb-3">
                      Project Specifications:
                    </h4>
                    <ul className="space-y-2">
                      {project.specs.map((spec, specIndex) => (
                        <li key={specIndex} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-orange-500 mr-2 mt-0.5 flex-shrink-0"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth="2"
                              d="M5 13l4 4L19 7"
                            ></path>
                          </svg>
                          <span className="text-gray-700">{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button className="bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
                    View Project Details
                  </button>
                </div>
              </div>
            ))}
          </div>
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

          {/* Gallery Filter */}
          {/* <div className="flex flex-wrap justify-center gap-4 mb-8">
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
                  />
                </div>

                <div className="absolute inset-0  bg-opacity-0 group-hover:bg-opacity-60 transition-all duration-300 rounded-xl flex items-end p-4">
                  <div className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="font-semibold mb-1">{image.name}</p>
                    <p className="text-sm opacity-90 capitalize">
                      {image.category}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div> */}
        </div>
      </section>

      {/* Safety & Quality Section */}
      <section className="py-16 md:py-24 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Commitment to{" "}
                <span className="text-orange-400">Safety & Quality</span>
              </h2>
              <p className="text-gray-300 mb-6 text-lg leading-relaxed">
                Our construction philosophy prioritizes safety, quality, and
                sustainability in every project we undertake.
              </p>
              <div className="space-y-4">
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-white">
                      Zero Accident Policy
                    </h4>
                    <p className="text-gray-400">
                      Rigorous safety protocols and continuous training
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-white">
                      Quality Assurance
                    </h4>
                    <p className="text-gray-400">
                      ISO certified processes and quality control
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-400 mr-3 mt-1 flex-shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    ></path>
                  </svg>
                  <div>
                    <h4 className="font-semibold text-white">
                      Sustainable Construction
                    </h4>
                    <p className="text-gray-400">
                      Eco-friendly materials and green building practices
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="bg-gray-700 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">
                    500+
                  </div>
                  <div className="text-gray-300">Safety Trained Workers</div>
                </div>
                <div className="bg-gray-700 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">
                    ISO 9001
                  </div>
                  <div className="text-gray-300">Quality Certified</div>
                </div>
              </div>
              <div className="space-y-4 mt-8">
                <div className="bg-gray-700 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">
                    0
                  </div>
                  <div className="text-gray-300">Major Incidents</div>
                </div>
                <div className="bg-gray-700 p-6 rounded-xl text-center">
                  <div className="text-2xl font-bold text-orange-400 mb-2">
                    LEED
                  </div>
                  <div className="text-gray-300">Green Building Certified</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-yellow-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Start Your Construction Project
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Let&apos;s build something extraordinary together. Contact us for
            your construction needs.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact">
              <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                Start a Project
              </button>
            </Link>
            <Link href="/projects">
              <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
                View All Projects
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
