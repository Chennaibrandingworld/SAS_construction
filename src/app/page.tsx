// "use client";

// import { useState, useEffect } from "react";
// import Head from "next/head";
// import ContactForm from "./components/common/ContactForm";
// import Link from "next/link";

// export default function Home() {
//   const [currentSlide, setCurrentSlide] = useState(0);
//   const [isVisible, setIsVisible] = useState(false);

//   const bannerImages = [
//     "/images/banner1.jpg",
//     "/images/banner2.jpg",
//     "/images/banner3.jpg",
//   ];

//   const nextSlide = () => {
//     setCurrentSlide((prev) =>
//       prev === bannerImages.length - 1 ? 0 : prev + 1
//     );
//   };

//   const prevSlide = () => {
//     setCurrentSlide((prev) =>
//       prev === 0 ? bannerImages.length - 1 : prev - 1
//     );
//   };

//   // Auto slide every 5 seconds
//   useEffect(() => {
//     const interval = setInterval(nextSlide, 5000);
//     return () => clearInterval(interval);
//   }, []);

//   // Fade-in animation on component mount
//   useEffect(() => {
//     setIsVisible(true);
//   }, []);

//   return (
//     <>
//       <Head>
//         <title>
//           CKIPS PRIVATE LIMITED - Empowering Education, Enabling Futures
//         </title>
//         <meta
//           name="description"
//           content="CKIPS provides innovative education solutions and collaborates with corporate partners through CSR initiatives to transform learning opportunities."
//         />
//       </Head>

//       <div
//         className={`transition-opacity duration-1000 ${
//           isVisible ? "opacity-100" : "opacity-0"
//         }`}
//       >
//         {/* Banner Carousel */}
//         <section className="relative h-[500px] md:h-[650px] lg:h-[700px] overflow-hidden">
//           {bannerImages.map((img, index) => (
//             <div
//               key={index}
//               className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
//                 index === currentSlide
//                   ? "opacity-100 scale-100"
//                   : "opacity-0 scale-105"
//               }`}
//             >
//               <div
//                 className="w-full h-full bg-cover bg-center"
//                 style={{ backgroundImage: `url(${img})` }}
//               ></div>
//               <div className="absolute inset-0 bg-gradient-to-r from-blue-900/70 to-purple-900/50 flex items-center justify-center">
//                 <div className="text-center text-white px-4 max-w-4xl mx-auto">
//                   <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
//                     Empowering Education,{" "}
//                     <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
//                       Enabling Futures
//                     </span>
//                   </h1>
//                   <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
//                     We provide innovative education solutions and collaborate
//                     with corporate partners through CSR initiatives to transform
//                     learning opportunities.
//                   </p>
//                   <div className="flex flex-col sm:flex-row justify-center gap-6">
//                     <Link href="/solutions">
//                       <button className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                         Explore Our Solutions
//                       </button>
//                     </Link>
//                     <Link href="/csr">
//                       <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                         Partner with Us (CSR)
//                       </button>
//                     </Link>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}

//           {/* Carousel Controls */}
//           <button
//             onClick={prevSlide}
//             className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M15 19l-7-7 7-7"
//               />
//             </svg>
//           </button>
//           <button
//             onClick={nextSlide}
//             className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
//           >
//             <svg
//               xmlns="http://www.w3.org/2000/svg"
//               className="h-6 w-6"
//               fill="none"
//               viewBox="0 0 24 24"
//               stroke="currentColor"
//             >
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M9 5l7 7-7 7"
//               />
//             </svg>
//           </button>

//           {/* Indicators */}
//           <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3">
//             {bannerImages.map((_, index) => (
//               <button
//                 key={index}
//                 onClick={() => setCurrentSlide(index)}
//                 className={`w-4 h-4 rounded-full transition-all duration-300 ${
//                   index === currentSlide
//                     ? "bg-white scale-125"
//                     : "bg-white/50 hover:bg-white/80"
//                 }`}
//               ></button>
//             ))}
//           </div>
//         </section>

//         {/* Quick Highlights */}
//         <section className="py-16 bg-gradient-to-br from-gray-50 to-blue-50">
//           <div className="container mx-auto px-4">
//             <div className="text-center mb-16">
//               <h2 className="text-4xl font-bold text-gray-800 mb-4">
//                 Why Choose CKIPS?
//               </h2>
//               <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
//               <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
//                 We are committed to transforming education through innovative
//                 solutions and strategic partnerships.
//               </p>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
//               <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-blue-100 rounded-full mb-6">
//                   <span className="text-2xl font-bold text-blue-600">15+</span>
//                 </div>
//                 <h3 className="text-2xl font-semibold text-gray-800 mb-4">
//                   Years of Expertise
//                 </h3>
//                 <p className="text-gray-600">
//                   In education and learning solutions
//                 </p>
//               </div>

//               <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-6">
//                   <span className="text-2xl font-bold text-green-600">5+</span>
//                 </div>
//                 <h3 className="text-2xl font-semibold text-gray-800 mb-4">
//                   Branches
//                 </h3>
//                 <p className="text-gray-600">Schools & learning centers</p>
//               </div>

//               <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-purple-100 rounded-full mb-6">
//                   <span className="text-2xl font-bold text-purple-600">
//                     500+
//                   </span>
//                 </div>
//                 <h3 className="text-2xl font-semibold text-gray-800 mb-4">
//                   Teachers Trained
//                 </h3>
//                 <p className="text-gray-600">
//                   Empowering parents and corporate partners
//                 </p>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* CTA Section */}
//         <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
//           <div className="container mx-auto px-4 text-center">
//             <h2 className="text-4xl font-bold mb-6">
//               Ready to Make a Difference?
//             </h2>
//             <p className="text-xl mb-10 max-w-3xl mx-auto">
//               Join us in our mission to transform education and create
//               opportunities for future generations.
//             </p>
//             <div className="flex flex-col sm:flex-row justify-center gap-6">
//               <Link href="/about">
//                 <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                   Learn More About Our Programs
//                 </button>
//               </Link>
//               <Link href="/doc/dummy-pdf.pdf" download>
//                 <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
//                   Download Brochure
//                 </button>
//               </Link>
//             </div>
//           </div>
//         </section>

//         <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
//           <div className="container mx-auto px-4">
//             <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
//               <div className="md:flex">
//                 {/* Left Column - Contact Info */}
//                 <div className="md:w-2/5 bg-gradient-to-b from-blue-600 to-purple-700 p-10 text-white">
//                   <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
//                   <p className="mb-8">
//                     Have questions about our services or interested in
//                     partnership opportunities? Reach out to us using the contact
//                     information below or fill out the form.
//                   </p>

//                   <div className="space-y-6">
//                     <div className="flex items-start">
//                       <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
//                         <span className="text-xl">📍</span>
//                       </div>
//                       <div>
//                         <h3 className="text-lg font-semibold mb-1">
//                           Office Address
//                         </h3>
//                         <p className="text-white/80">
//                           {" "}
//                           No:15, Third street,Nandeeswarar Colony, Nandivaram
//                           Guduvancheri
//                         </p>
//                       </div>
//                     </div>

//                     <div className="flex items-start">
//                       <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
//                         <span className="text-xl">📞</span>
//                       </div>
//                       <div>
//                         <h3 className="text-lg font-semibold mb-1">
//                           Phone Number
//                         </h3>
//                         <p className="text-white/80">9962547088</p>
//                       </div>
//                     </div>

//                     <div className="flex items-start">
//                       <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
//                         <span className="text-xl">✉️</span>
//                       </div>
//                       <div>
//                         <h3 className="text-lg font-semibold mb-1">
//                           Email Address
//                         </h3>
//                         <p className="text-white/80">
//                           CKinovativepublicschool@gmail.com
//                         </p>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="mt-10 pt-6 border-t border-white/20">
//                     <h4 className="text-lg font-semibold mb-4">
//                       Business Hours
//                     </h4>
//                     <p className="text-white/80">Monday - Friday: 9AM - 6PM</p>
//                     <p className="text-white/80">Saturday: 10AM - 4PM</p>
//                     <p className="text-white/80">Sunday: Closed</p>
//                   </div>
//                 </div>

//                 {/* Right Column - Form */}
//                 <div className="md:w-3/5 p-10">
//                   <h2 className="text-3xl font-bold text-gray-800 mb-2">
//                     Send us a Message
//                   </h2>
//                   <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mb-8"></div>
//                   <ContactForm />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>
//       </div>

//       <style jsx global>{`
//         @keyframes fade-in {
//           from {
//             opacity: 0;
//             transform: translateY(20px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }
//         .animate-fade-in {
//           animation: fade-in 1s ease-out forwards;
//         }
//       `}</style>
//     </>
//   );
// }
"use client";

import { useState, useEffect } from "react";
import Head from "next/head";
import ContactForm from "./components/common/ContactForm";
import Link from "next/link";

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const bannerImages = [
    "/images/banners/banner1.jpg",
    "/images/banners/banner2.jpg",
    "/images/banners/banner3.jpg",
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) =>
      prev === bannerImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentSlide((prev) =>
      prev === 0 ? bannerImages.length - 1 : prev - 1
    );
  };

  // Auto slide every 5 seconds
  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  // Fade-in animation on component mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <>
      <div
        className={`transition-opacity duration-1000 ${
          isVisible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Banner Carousel */}
        <section className="relative h-[500px] md:h-[650px] lg:h-[700px] overflow-hidden">
          {bannerImages.map((img, index) => (
            <div
              key={index}
              className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                index === currentSlide
                  ? "opacity-100 scale-100"
                  : "opacity-0 scale-105"
              }`}
            >
              <div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url(${img})` }}
              ></div>
              {/* <div className="absolute inset-0 bg-gradient-to-r from-orange-900/70 to-yellow-800/50 flex items-center justify-center"> */}
              <div className="absolute inset-0 bg-gradient-to-r from-gray-300/70 to-gray-300/50 flex items-center justify-center">
                <div className="text-center text-white px-4 max-w-4xl mx-auto">
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
                    Building Excellence,{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
                      Crafting Legacies
                    </span>
                  </h1>
                  <p className="text-xl md:text-2xl mb-10 max-w-3xl mx-auto leading-relaxed">
                    Premier construction company delivering exceptional
                    residential, commercial, and industrial projects with
                    unmatched quality and expertise.
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-6">
                    <Link href="/projects">
                      <button className="bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                        View Our Projects
                      </button>
                    </Link>
                    <Link href="/services">
                      <button className="bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                        Our Services
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Carousel Controls */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-4 rounded-full backdrop-blur-sm transition-all duration-300 hover:scale-110"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Indicators */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center space-x-3">
            {bannerImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? "bg-white scale-125"
                    : "bg-white/50 hover:bg-white/80"
                }`}
              ></button>
            ))}
          </div>
        </section>

        {/* Quick Highlights */}
        <section className="py-16 bg-gradient-to-br from-gray-50 to-orange-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">
                Why Choose SAS Constructions?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
              <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
                With decades of experience and commitment to excellence, we
                deliver construction projects that stand the test of time.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
              <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 rounded-full mb-6">
                  <span className="text-2xl font-bold text-orange-600">
                    25+
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  Years of Excellence
                </h3>
                <p className="text-gray-600">
                  Trusted construction expertise since 1999
                </p>
              </div>

              <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-yellow-100 rounded-full mb-6">
                  <span className="text-2xl font-bold text-yellow-600">
                    150+
                  </span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  Projects Completed
                </h3>
                <p className="text-gray-600">
                  Residential, commercial & industrial
                </p>
              </div>

              <div className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-red-100 rounded-full mb-6">
                  <span className="text-2xl font-bold text-red-600">98%</span>
                </div>
                <h3 className="text-2xl font-semibold text-gray-800 mb-4">
                  Client Satisfaction
                </h3>
                <p className="text-gray-600">Delivering beyond expectations</p>
              </div>
            </div>

            {/* Additional Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-gray-800 mb-2">
                  50M+
                </div>
                <div className="text-gray-600">Square Feet Built</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-gray-800 mb-2">ISO</div>
                <div className="text-gray-600">Quality Certified</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-gray-800 mb-2">
                  500+
                </div>
                <div className="text-gray-600">Skilled Workers</div>
              </div>
              <div className="text-center p-6 bg-white rounded-xl shadow-md">
                <div className="text-2xl font-bold text-gray-800 mb-2">
                  24/7
                </div>
                <div className="text-gray-600">Project Support</div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Preview */}
        <section className="py-20 bg-gray-800 text-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold mb-4">
                Our Construction Services
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
              <p className="text-xl text-gray-300 max-w-3xl mx-auto">
                Comprehensive construction solutions tailored to meet your
                specific needs and vision
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-gray-700 rounded-2xl p-8 hover:bg-gray-600 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-orange-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🏠</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  Residential Construction
                </h3>
                <p className="text-gray-300 mb-4">
                  Custom homes, apartments, villas, and residential complexes
                  built with precision and care.
                </p>
                <ul className="text-gray-400 space-y-2">
                  <li>• Luxury Villas</li>
                  <li>• Apartment Complexes</li>
                  <li>• Individual Homes</li>
                  <li>• Gated Communities</li>
                </ul>
              </div>

              <div className="bg-gray-700 rounded-2xl p-8 hover:bg-gray-600 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-yellow-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🏢</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">Commercial Projects</h3>
                <p className="text-gray-300 mb-4">
                  Office buildings, shopping malls, hotels, and commercial
                  spaces designed for business success.
                </p>
                <ul className="text-gray-400 space-y-2">
                  <li>• Office Complexes</li>
                  <li>• Shopping Malls</li>
                  <li>• Hotels & Resorts</li>
                  <li>• Retail Spaces</li>
                </ul>
              </div>

              <div className="bg-gray-700 rounded-2xl p-8 hover:bg-gray-600 transition-all duration-300 transform hover:-translate-y-2">
                <div className="w-14 h-14 bg-red-500 rounded-lg flex items-center justify-center mb-6">
                  <span className="text-2xl">🏭</span>
                </div>
                <h3 className="text-2xl font-bold mb-4">
                  Industrial Construction
                </h3>
                <p className="text-gray-300 mb-4">
                  Factories, warehouses, and industrial facilities built for
                  efficiency and durability.
                </p>
                <ul className="text-gray-400 space-y-2">
                  <li>• Manufacturing Plants</li>
                  <li>• Warehouses</li>
                  <li>• Industrial Parks</li>
                  <li>• Logistics Centers</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-orange-600 to-yellow-700 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-6">
              Ready to Start Your Construction Project?
            </h2>
            <p className="text-xl mb-10 max-w-3xl mx-auto">
              Let&apos;s build your vision together. Contact us for a free
              consultation and project estimate.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <Link href="/contact">
                <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                  Get Free Consultation
                </button>
              </Link>
              <Link href="/projects">
                <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
                  View Our Portfolio
                </button>
              </Link>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-orange-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
              <div className="md:flex">
                {/* Left Column - Contact Info */}
                <div className="md:w-2/5 bg-gradient-to-b from-orange-600 to-yellow-700 p-10 text-white">
                  <h3 className="text-3xl font-bold mb-6">Get In Touch</h3>
                  <p className="mb-8">
                    Ready to start your construction project? Contact us for a
                    free consultation, project estimate, or to discuss your
                    construction needs.
                  </p>

                  <div className="space-y-6">
                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-xl">📍</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1">
                          Office Address
                        </h3>
                        <p className="text-white/80">
                          Pudukottai,India
                          
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-xl">📞</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1">
                          Phone Number
                        </h3>
                        <p className="text-white/80">+91-9943039193</p>
                        
                      </div>
                    </div>

                    <div className="flex items-start">
                      <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                        <span className="text-xl">✉️</span>
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold mb-1">
                          Email Address
                        </h3>
                        <p className="text-white/80">
                           sasconstructions@gmail.com
                        </p>
                        
                      </div>
                    </div>
                  </div>

                  <div className="mt-10 pt-6 border-t border-white/20">
                    <h4 className="text-lg font-semibold mb-4">
                      Business Hours
                    </h4>
                    <p className="text-white/80">Monday - Friday: 8AM - 7PM</p>
                    <p className="text-white/80">Saturday: 9AM - 5PM</p>
                    <p className="text-white/80">Sunday: Emergency Only</p>
                  </div>
                </div>

                {/* Right Column - Form */}
                <div className="md:w-3/5 p-10">
                  <h2 className="text-3xl font-bold text-gray-800 mb-2">
                    Start Your Project
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mb-8"></div>
                  <ContactForm />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <style jsx global>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-out forwards;
        }
      `}</style>
    </>
  );
}
