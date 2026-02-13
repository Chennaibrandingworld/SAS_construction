// "use client";

// import Link from "next/link";
// import { useState } from "react";

// export default function SolutionsPage() {
//   const [activeTab, setActiveTab] = useState("all");

//   const solutions = [
//     {
//       title: "School Management & Support Services",
//       description:
//         "Academic consultancy, training, and operations support to help schools run efficiently and effectively.",
//       icon: "🏫",
//       category: "school",
//       features: [
//         "Academic Consultancy",
//         "Operations Support",
//         "Administrative Training",
//         "Quality Assurance",
//       ],
//     },
//     {
//       title: "Holistic Learning Programs",
//       description:
//         "Skill development, extracurricular activities, and life skills programs for comprehensive student development.",
//       icon: "🌱",
//       category: "learning",
//       features: [
//         "Skill Development",
//         "Extracurricular Activities",
//         "Life Skills Training",
//         "Career Guidance",
//       ],
//     },
//     {
//       title: "Digital Learning Platforms",
//       description:
//         "E-learning content, apps, and online tools to enhance the learning experience both in and out of the classroom.",
//       icon: "💻",
//       category: "digital",
//       features: [
//         "E-Learning Content",
//         "Educational Apps",
//         "Online Assessment Tools",
//         "Learning Management System",
//       ],
//     },
//     {
//       title: "Teacher Training & Development",
//       description:
//         "Professional development programs to equip educators with modern teaching methodologies and tools.",
//       icon: "👩‍🏫",
//       category: "training",
//       features: [
//         "Professional Development",
//         "Teaching Methodologies",
//         "Classroom Management",
//         "Technology Integration",
//       ],
//     },
//     {
//       title: "Student Development Programs",
//       description:
//         "Specialized programs focused on enhancing student capabilities, confidence, and career readiness.",
//       icon: "🎓",
//       category: "student",
//       features: [
//         "Capability Enhancement",
//         "Confidence Building",
//         "Career Readiness",
//         "Leadership Development",
//       ],
//     },
//     {
//       title: "STEM & Robotics Labs",
//       description:
//         "Hands-on learning experiences with cutting-edge technology to prepare students for the future.",
//       icon: "🤖",
//       category: "stem",
//       features: [
//         "Hands-on Learning",
//         "Cutting-edge Technology",
//         "Future Skills",
//         "Innovation Labs",
//       ],
//     },
//   ];

//   const pricingTiers = [
//     {
//       name: "Starter",
//       price: "₹2,50,000",
//       period: "one-time investment",
//       popular: false,
//       features: [
//         "Basic robotics kit (10 sets)",
//         "Curriculum for 1 year",
//         "2-day teacher training workshop",
//         "Quarterly maintenance support",
//         "Online resource access",
//       ],
//       buttonText: "Get Started",
//     },
//     {
//       name: "Growth",
//       price: "₹4,50,000",
//       period: "one-time investment",
//       popular: true,
//       features: [
//         "Advanced robotics kit (20 sets)",
//         "Curriculum for 2 years",
//         "5-day comprehensive teacher training",
//         "Monthly maintenance support",
//         "Dedicated online support portal",
//         "Student assessment tools",
//       ],
//       buttonText: "Choose Plan",
//     },
//     {
//       name: "Enterprise",
//       price: "Custom Quote",
//       period: "tailored solution",
//       popular: false,
//       features: [
//         "Premium robotics equipment (30+ sets)",
//         "Custom curriculum development",
//         "Ongoing teacher development program",
//         "Weekly maintenance & support",
//         "24/7 dedicated support",
//         "Student competition entry support",
//         "Progress analytics dashboard",
//       ],
//       buttonText: "Contact Sales",
//     },
//   ];

//   const filteredSolutions =
//     activeTab === "all"
//       ? solutions
//       : solutions.filter((solution) => solution.category === activeTab);

//   return (
//     <>
//       {/* Hero Section */}
//       <section className="relative bg-gradient-to-r from-blue-900 to-purple-800 text-white py-20 md:py-28 overflow-hidden">
//         <div className="absolute inset-0 bg-black/20"></div>
//         <div className="absolute top-0 left-0 w-full h-full">
//           <div className="absolute top-10 left-10 w-20 h-20 bg-blue-500/20 rounded-full"></div>
//           <div className="absolute top-1/4 right-20 w-16 h-16 bg-purple-500/20 rounded-full"></div>
//           <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-cyan-500/20 rounded-full"></div>
//         </div>
//         <div className="container mx-auto px-4 text-center relative z-10">
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
//             Our{" "}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-cyan-400">
//               Solutions
//             </span>
//           </h1>
//           <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
//             Comprehensive education services for schools, teachers, and students
//             designed to transform learning experiences
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-green-400 to-cyan-400 mx-auto mt-8"></div>
//         </div>
//       </section>

//       {/* Solutions Grid with Filter */}
//       <section className="py-16 md:py-24 bg-gray-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Education Solutions Portfolio
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto mb-6"></div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Discover our comprehensive range of educational solutions designed
//               to meet the evolving needs of modern education
//             </p>
//           </div>

//           {/* Filter Tabs */}
//           <div className="flex flex-wrap justify-center gap-4 mb-12">
//             {[
//               { id: "all", label: "All Solutions" },
//               { id: "school", label: "School Support" },
//               { id: "learning", label: "Learning Programs" },
//               { id: "digital", label: "Digital Solutions" },
//               { id: "training", label: "Teacher Training" },
//               { id: "stem", label: "STEM & Robotics" },
//             ].map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
//                   activeTab === tab.id
//                     ? "bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg"
//                     : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
//                 }`}
//               >
//                 {tab.label}
//               </button>
//             ))}
//           </div>

//           {/* Solutions Grid */}
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//             {filteredSolutions.map((solution, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
//               >
//                 <div className="p-8">
//                   <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-2xl mb-6">
//                     {solution.icon}
//                   </div>
//                   <h3 className="text-xl font-bold text-gray-800 mb-4">
//                     {solution.title}
//                   </h3>
//                   <p className="text-gray-600 mb-6 leading-relaxed">
//                     {solution.description}
//                   </p>
//                   <ul className="space-y-2 mb-6">
//                     {solution.features.map((feature, fIndex) => (
//                       <li
//                         key={fIndex}
//                         className="flex items-center text-sm text-gray-500"
//                       >
//                         <svg
//                           className="w-4 h-4 text-green-500 mr-2"
//                           fill="none"
//                           stroke="currentColor"
//                           viewBox="0 0 24 24"
//                         >
//                           <path
//                             strokeLinecap="round"
//                             strokeLinejoin="round"
//                             strokeWidth="2"
//                             d="M5 13l4 4L19 7"
//                           ></path>
//                         </svg>
//                         {feature}
//                       </li>
//                     ))}
//                   </ul>
//                   <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
//                     Learn More
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* STEM & Robotics Pricing */}
//       <section className="py-16 md:py-24 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               STEM & Robotics Lab Packages
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-cyan-500 mx-auto mb-6"></div>
//             <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//               Comprehensive packages to bring cutting-edge technology education
//               to your institution
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//             {pricingTiers.map((tier, index) => (
//               <div
//                 key={index}
//                 className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
//                   tier.popular
//                     ? "border-cyan-500 shadow-2xl md:scale-105 z-10"
//                     : "border-gray-200 shadow-lg"
//                 }`}
//               >
//                 {/* {tier.popular && (
//                   <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-cyan-500 text-white px-6 py-2 rounded-full text-sm font-bold whitespace-nowrap">
//                     MOST POPULAR
//                   </div>
//                 )} */}

//                 <div className="p-6 bg-white h-full flex flex-col">
//                   {/* Header */}
//                   <div className="text-center mb-6">
//                     <h3 className="text-2xl font-bold text-gray-800 mb-2">
//                       {tier.name}
//                     </h3>
//                     <div className="text-3xl font-bold text-gray-800 mb-1">
//                       {tier.price}
//                     </div>
//                     <div className="text-sm text-gray-500">{tier.period}</div>
//                   </div>
//                   {tier.popular && (
//                     <div className="  bg-cyan-500 text-white text-center px-6 py-2  mb-2 rounded-full text-sm font-bold whitespace-nowrap">
//                       MOST POPULAR
//                     </div>
//                   )}
//                   {/* Features List */}
//                   <div className="flex-grow mb-6">
//                     <ul className="space-y-3">
//                       {tier.features.map((feature, fIndex) => (
//                         <li key={fIndex} className="flex items-start">
//                           <svg
//                             className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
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
//                           <span className="text-gray-600 text-sm leading-tight">
//                             {feature}
//                           </span>
//                         </li>
//                       ))}
//                     </ul>
//                   </div>

//                   {/* Button */}
//                   <button
//                     className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 ${
//                       tier.popular
//                         ? "bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white shadow-lg"
//                         : "bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white shadow-md"
//                     }`}
//                   >
//                     {tier.buttonText}
//                   </button>
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6">
//             Ready to Transform Education?
//           </h2>
//           <p className="text-xl mb-10 max-w-3xl mx-auto">
//             Contact us to learn how our innovative solutions can benefit your
//             institution and create lasting impact
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-6">
//             <Link href="/contact">
//               <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                 Contact Us Today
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

export default function ServicesPage() {
  const [activeTab, setActiveTab] = useState("all");

  const services = [
    {
      title: "Residential Construction",
      description:
        "Custom homes, apartments, villas, and residential complexes built with precision and quality craftsmanship.",
      icon: "🏠",
      category: "residential",
      features: [
        "Custom Home Building",
        "Apartment Complexes",
        "Luxury Villas",
        "Gated Communities",
      ],
    },
    {
      title: "Commercial Projects",
      description:
        "Office buildings, shopping malls, hotels, and commercial spaces designed for business success and durability.",
      icon: "🏢",
      category: "commercial",
      features: [
        "Office Complexes",
        "Shopping Malls",
        "Hotels & Resorts",
        "Retail Spaces",
      ],
    },
    {
      title: "Industrial Construction",
      description:
        "Factories, warehouses, and industrial facilities built for efficiency, safety, and long-term reliability.",
      icon: "🏭",
      category: "industrial",
      features: [
        "Manufacturing Plants",
        "Warehouses",
        "Industrial Parks",
        "Logistics Centers",
      ],
    },
    {
      title: "Renovation & Remodeling",
      description:
        "Transform existing spaces with our expert renovation services, from minor updates to complete overhauls.",
      icon: "🔨",
      category: "renovation",
      features: [
        "Interior Renovation",
        "Structural Upgrades",
        "Space Optimization",
        "Modernization",
      ],
    },
    {
      title: "Project Management",
      description:
        "Comprehensive project oversight ensuring timely delivery, budget adherence, and quality control.",
      icon: "📊",
      category: "management",
      features: [
        "Timeline Management",
        "Budget Control",
        "Quality Assurance",
        "Stakeholder Coordination",
      ],
    },
    {
      title: "Construction Consulting",
      description:
        "Expert advice on construction planning, feasibility studies, and regulatory compliance.",
      icon: "👷",
      category: "consulting",
      features: [
        "Feasibility Studies",
        "Regulatory Compliance",
        "Technical Advisory",
        "Project Planning",
      ],
    },
  ];

  const constructionPackages = [
    {
      name: "Basic Construction",
      price: "₹1,500/sq.ft",
      period: "starting price",
      popular: false,
      features: [
        "Standard quality materials",
        "Basic finishes & fixtures",
        "90-120 day completion timeline",
        "Project manager supervision",
        "Quality assurance checks",
      ],
      buttonText: "Get Quote",
    },
    {
      name: "Premium Construction",
      price: "₹2,200/sq.ft",
      period: "starting price",
      popular: true,
      features: [
        "Premium quality materials",
        "High-end finishes & fixtures",
        "120-180 day completion timeline",
        "Dedicated project team",
        "Advanced quality control",
        "Warranty included",
      ],
      buttonText: "Choose Plan",
    },
    {
      name: "Luxury Construction",
      price: "Custom Quote",
      period: "tailored solution",
      popular: false,
      features: [
        "Luxury imported materials",
        "Custom architectural designs",
        "180-270 day completion timeline",
        "Senior project management",
        "24/7 site supervision",
        "Extended warranty",
        "Smart home integration",
      ],
      buttonText: "Contact Sales",
    },
  ];

  const filteredServices =
    activeTab === "all"
      ? services
      : services.filter((service) => service.category === activeTab);

  return (
    <>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-orange-900 to-yellow-800 text-white py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-20 h-20 bg-orange-500/20 rounded-full"></div>
          <div className="absolute top-1/4 right-20 w-16 h-16 bg-yellow-500/20 rounded-full"></div>
          <div className="absolute bottom-20 left-1/4 w-24 h-24 bg-red-500/20 rounded-full"></div>
        </div>
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Services
            </span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Comprehensive construction services for residential, commercial, and
            industrial projects with unmatched quality and expertise
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Services Grid with Filter */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Construction Services Portfolio
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our comprehensive range of construction services designed
              to meet your project requirements with excellence and precision
            </p>
          </div>

          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {[
              { id: "all", label: "All Services" },
              { id: "residential", label: "Residential" },
              { id: "commercial", label: "Commercial" },
              { id: "industrial", label: "Industrial" },
              { id: "renovation", label: "Renovation" },
              { id: "management", label: "Project Management" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  activeTab === tab.id
                    ? "bg-gradient-to-r from-orange-600 to-yellow-600 text-white shadow-lg"
                    : "bg-white text-gray-700 hover:bg-gray-100 shadow-md"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 transform hover:-translate-y-2 border border-gray-100"
              >
                <div className="p-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center text-2xl mb-6">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, fIndex) => (
                      <li
                        key={fIndex}
                        className="flex items-center text-sm text-gray-500"
                      >
                        <svg
                          className="w-4 h-4 text-green-500 mr-2"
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
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <button className="w-full bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-medium py-3 px-6 rounded-lg transition-all duration-300 transform hover:-translate-y-1">
                    Learn More
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Construction Packages */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Construction Packages
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Transparent pricing packages tailored to meet different
              construction needs and budgets
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {constructionPackages.map((pkg, index) => (
              <div
                key={index}
                className={`relative rounded-2xl overflow-hidden border-2 transition-all duration-300 ${
                  pkg.popular
                    ? "border-yellow-500 shadow-2xl md:scale-105 z-10"
                    : "border-gray-200 shadow-lg"
                }`}
              >
                <div className="p-6 bg-white h-full flex flex-col">
                  {/* Header */}
                  <div className="text-center mb-6">
                    <h3 className="text-2xl font-bold text-gray-800 mb-2">
                      {pkg.name}
                    </h3>
                    <div className="text-3xl font-bold text-gray-800 mb-1">
                      {pkg.price}
                    </div>
                    <div className="text-sm text-gray-500">{pkg.period}</div>
                  </div>
                  {pkg.popular && (
                    <div className="bg-yellow-500 text-white text-center px-6 py-2 mb-2 rounded-full text-sm font-bold whitespace-nowrap">
                      MOST POPULAR
                    </div>
                  )}

                  {/* Features List */}
                  <div className="flex-grow mb-6">
                    <ul className="space-y-3">
                      {pkg.features.map((feature, fIndex) => (
                        <li key={fIndex} className="flex items-start">
                          <svg
                            className="w-5 h-5 text-green-500 mr-3 mt-0.5 flex-shrink-0"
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
                          <span className="text-gray-600 text-sm leading-tight">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Button */}
                  <button
                    className={`w-full py-3 px-4 rounded-lg font-bold transition-all duration-300 ${
                      pkg.popular
                        ? "bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white shadow-lg"
                        : "bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white shadow-md"
                    }`}
                  >
                    {pkg.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 md:py-24 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Construction Process
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              A systematic approach ensuring quality, timeliness, and client
              satisfaction at every stage
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                1
              </div>
              <h3 className="text-xl font-bold mb-3">
                Consultation & Planning
              </h3>
              <p className="text-gray-300 text-sm">
                Initial meeting, requirement analysis, feasibility study, and
                project planning
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                2
              </div>
              <h3 className="text-xl font-bold mb-3">Design & Approval</h3>
              <p className="text-gray-300 text-sm">
                Architectural design, 3D visualization, regulatory approvals,
                and finalization
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                3
              </div>
              <h3 className="text-xl font-bold mb-3">Construction</h3>
              <p className="text-gray-300 text-sm">
                Site preparation, foundation work, structural construction, and
                finishing
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-orange-500 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                4
              </div>
              <h3 className="text-xl font-bold mb-3">Handover & Support</h3>
              <p className="text-gray-300 text-sm">
                Quality inspection, client handover, documentation, and
                after-sales support
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-yellow-700 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Start Your Construction Project?
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Contact us for a free consultation and lets build your vision
            together with our expert construction services
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact">
              <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                Get Free Consultation
              </button>
            </Link>
            <Link href="/projects">
              <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
                View Our Projects
              </button>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
