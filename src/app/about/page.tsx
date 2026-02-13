// import type { Metadata } from "next";
// import Image from "next/image";

// import Link from "next/link";

// export const metadata: Metadata = {
//   title: "About Us - CKIPS PRIVATE LIMITED",
//   description:
//     "Learn about CKIPS's mission to provide quality education for every child through innovative solutions and CSR collaborations.",
// };

// export default function AboutPage() {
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
//           <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
//             About{" "}
//             <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
//               CKIPS
//             </span>
//           </h1>
//           <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
//             Bridging learning gaps with innovative education practices and
//             holistic development approaches
//           </p>
//           <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto mt-8"></div>
//         </div>
//       </section>
//       <section className="py-16 md:py-24 bg-white">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Meet Our Principal
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
//           </div>

//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
//             {/* Principal Photo */}
//             {/* <div className="order-1">
//               <div className="relative rounded-2xl overflow-hidden shadow-2xl">
//                 <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center relative overflow-hidden">

//                   <div className="w-full h-full flex items-center justify-center bg-gray-200">

//                     Replace with actual image:{" "}
//                     <img
//                       src="/images/principal.jpeg"
//                       alt="Dr. Nirmala Mohan"
//                       className="absolute inset-0 w-full h-full object-contain"
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div> */}
//             <div className="order-1">
//               <div className="relative rounded-2xl overflow-hidden shadow-2xl">
//                 <div className="aspect-square bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
//                   <div className="w-full h-full flex items-center justify-center bg-gray-200">
//                     <Image
//                       src="/images/principal.jpeg"
//                       alt="Dr. Nirmala Mohan"
//                       width={500}
//                       height={500}
//                       className="w-full h-full object-cover"
//                       priority={false}
//                     />
//                   </div>
//                 </div>
//               </div>
//             </div>
//             {/* Principal Information */}
//             <div className="order-2">
//               <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
//                 Dr. Nirmala Mohan
//               </h3>
//               <p className="text-lg text-blue-600 font-medium mb-6">
//                 Visionary Educator | School Leader | Curriculum Innovator
//               </p>

//               <p className="text-gray-600 mb-6 leading-relaxed">
//                 Dr. Nirmala Mohan, our esteemed Principal, brings with her over
//                 15 years of rich experience in the field of education, school
//                 leadership, and child development. A dynamic academician and
//                 administrator, she holds a Ph.D. in Education, an M.Sc, an MBA
//                 in School Management, B.Ed, and Diploma in Montessori Teacher
//                 Training (DMNTT). Her vast academic expertise is complemented by
//                 a solid foundation in corporate professionalism, having worked
//                 for 4 years in a leading MNC.
//               </p>

//               <p className="text-gray-600 mb-8 leading-relaxed">
//                 Her deep-rooted passion for early childhood education began at
//                 Kids International School, where she served as a Centre Head,
//                 later becoming the Principal of CK Innovative Public School and
//                 multiple branches of Chocolate Kids Play School (Kannivakam,
//                 Melakottaiyur, and Urapakkam). Today, we are proud to have her
//                 as the principal of our institution, where she continues to lead
//                 with innovation, compassion, and excellence.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>
//       <section className=" bg-white">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
//             <div className="order-2">
//               <div className="bg-blue-50 p-6 rounded-xl border border-blue-100 mb-8">
//                 <h4 className="text-xl font-semibold text-gray-800 mb-4">
//                   Curriculum Development & Academic Innovation:
//                 </h4>
//                 <p className="text-gray-600 mb-4 leading-relaxed">
//                   Dr. Nirmala is a certified Montessori educator with an
//                   in-depth understanding of child psychology, curriculum design,
//                   and practical learning integration. She has personally
//                   designed and published customized kindergarten worksheets and
//                   notebooks, aligned with the NCERT curriculum, tailored to
//                   foster foundational concepts through engaging, activity-based
//                   learning.
//                 </p>
//                 <p className="text-gray-600 leading-relaxed">
//                   Her vision extends beyond textbooks she believes in preparing
//                   children for life. Under her leadership:
//                 </p>
//                 <ul className="mt-4 space-y-2">
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       Classrooms are transformed into interactive learning hubs
//                     </span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       Children engage in real-life simulations, hands-on
//                       activities, and practical life skill development
//                     </span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-blue-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       Staff and parents work in harmony to ensure each
//                       child&apos;s holistic growth
//                     </span>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Principal Information */}
//             <div className="order-1">
//               <div className="bg-purple-50 p-6 rounded-xl border border-purple-100">
//                 <h4 className="text-xl font-semibold text-gray-800 mb-4">
//                   Leadership in School Management:
//                 </h4>
//                 <p className="text-gray-600 mb-4 leading-relaxed">
//                   Dr. Nirmala Mohan is known for her exceptional administrative
//                   capabilities, ensuring a structured and nurturing school
//                   environment. Her leadership guarantees:
//                 </p>
//                 <ul className="space-y-2">
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       A disciplined campus with a strong focus on dress code,
//                       grooming, and ethics
//                     </span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       Seamless coordination between parents, students, and staff
//                     </span>
//                   </li>
//                   <li className="flex items-start">
//                     <span className="text-purple-500 mr-2 mt-1">•</span>
//                     <span className="text-gray-600">
//                       High standards in school infrastructure and operational
//                       efficiency
//                     </span>
//                   </li>
//                 </ul>
//                 <p className="text-gray-600 mt-4 leading-relaxed">
//                   Her values-driven approach has set strong standards in
//                   behavior, communication, and academic culture within the
//                   school community.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//       {/* Who We Are */}
//       <section className="py-16 md:py-24 bg-gray-200">
//         <div className="container mx-auto px-4">
//           <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//             <div className="order-2 lg:order-1">
//               <div className="inline-block bg-gradient-to-r from-blue-100 to-purple-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-6">
//                 WHO WE ARE
//               </div>
//               <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
//                 Transforming Education Through Innovation
//               </h2>
//               <p className="text-lg text-gray-600 mb-6 leading-relaxed">
//                 CKIPS Pvt. Ltd. is an education-focused company committed to
//                 bridging learning gaps and supporting schools, teachers, and
//                 students with holistic learning practices. We believe that every
//                 child deserves access to quality education regardless of their
//                 background.
//               </p>
//               <p className="text-lg text-gray-600 mb-8 leading-relaxed">
//                 With over{" "}
//                 <span className="font-semibold text-blue-600">
//                   15 years of experience
//                 </span>{" "}
//                 in the education sector, we have established ourselves as a
//                 trusted partner for schools, parents, and corporate
//                 organizations looking to make a meaningful impact in education.
//               </p>
//               <div className="flex flex-wrap gap-4">
//                 <div className="bg-blue-50 text-gray-900 border border-blue-100 rounded-lg px-4 py-2">
//                   <span className="font-semibold text-blue-600">15+</span> Years
//                   Experience
//                 </div>
//                 <div className="bg-green-50 text-gray-900 border border-green-100 rounded-lg px-4 py-2">
//                   <span className="font-semibold text-green-600">5+</span>{" "}
//                   Branches
//                 </div>
//                 <div className="bg-purple-50 text-gray-900 border border-purple-100 rounded-lg px-4 py-2">
//                   <span className="font-semibold text-purple-600">1000+</span>{" "}
//                   Partners
//                 </div>
//               </div>
//             </div>

//             <div className="order-1 lg:order-2">
//               <div className="relative rounded-2xl overflow-hidden shadow-2xl">
//                 <div className="aspect-video rounded-2xl flex items-center justify-center relative overflow-hidden">
//                   {/* Background Image */}
//                   <img
//                     src="/images/banner1.jpg"
//                     alt="Education Transformation"
//                     className="absolute inset-0 w-full h-full object-cover"
//                   />

//                   {/* Overlay Content */}
//                   <div className="relative z-10 text-center text-white p-8">
//                     <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
//                       <svg
//                         className="w-12 h-12"
//                         fill="none"
//                         stroke="currentColor"
//                         viewBox="0 0 24 24"
//                       >
//                         <path
//                           strokeLinecap="round"
//                           strokeLinejoin="round"
//                           strokeWidth="2"
//                           d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-4m-4 0H9m4 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v12m4 0V9m0 12h4m-4 0V9m4 0h2m-2 0V5a2 2 0 012-2h2a2 2 0 012 2v4m-4 0v12m4-12v12"
//                         ></path>
//                       </svg>
//                     </div>
//                     <p className="text-lg font-semibold">
//                       Education Transformation
//                     </p>
//                     <p className="text-sm opacity-80 mt-2">
//                       Building brighter futures through learning
//                     </p>
//                   </div>

//                   {/* Optional overlay gradient for readability */}
//                   <div className="absolute inset-0 bg-black/25"></div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Vision & Mission */}
//       <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-blue-50">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Our Vision & Mission
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
//             <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
//               Guiding principles that drive our commitment to educational
//               excellence
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
//             <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-500 hover:-translate-y-2">
//               <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center text-white text-3xl mb-6">
//                 <svg
//                   className="w-8 h-8"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
//                   ></path>
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
//                   ></path>
//                 </svg>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                 Our Vision
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 Quality Education for Every Child. We envision a world where all
//                 children have access to excellent educational opportunities
//                 regardless of their background or circumstances. A future where
//                 learning knows no boundaries.
//               </p>
//             </div>

//             <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-500 hover:-translate-y-2">
//               <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center text-white text-3xl mb-6">
//                 <svg
//                   className="w-8 h-8"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth="2"
//                     d="M13 10V3L4 14h7v7l9-11h-7z"
//                   ></path>
//                 </svg>
//               </div>
//               <h3 className="text-2xl font-bold text-gray-800 mb-4">
//                 Our Mission
//               </h3>
//               <p className="text-gray-600 leading-relaxed">
//                 To innovate in education and collaborate with organizations for
//                 impactful CSR initiatives that create equal opportunities for
//                 all learners. We aim to transform educational ecosystems through
//                 comprehensive, sustainable solutions.
//               </p>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Values Section */}
//       <section className="py-16 md:py-24 bg-gray-200">
//         <div className="container mx-auto px-4">
//           <div className="text-center mb-16">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
//               Our Core Values
//             </h2>
//             <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 mx-auto"></div>
//             <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
//               The principles that guide everything we do at CKIPS
//             </p>
//           </div>

//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
//             {[
//               {
//                 icon: (
//                   <svg
//                     className="w-8 h-8"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
//                     ></path>
//                   </svg>
//                 ),
//                 title: "Excellence",
//                 description:
//                   "We strive for the highest quality in all our educational programs and services, ensuring measurable impact and sustainable results.",
//                 color: "from-blue-500 to-cyan-500",
//               },
//               {
//                 icon: (
//                   <svg
//                     className="w-8 h-8"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
//                     ></path>
//                   </svg>
//                 ),
//                 title: "Compassion",
//                 description:
//                   "We approach education with empathy and understanding for diverse learning needs, creating inclusive environments for all students.",
//                 color: "from-green-500 to-emerald-500",
//               },
//               {
//                 icon: (
//                   <svg
//                     className="w-8 h-8"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M13 10V3L4 14h7v7l9-11h-7z"
//                     ></path>
//                   </svg>
//                 ),
//                 title: "Innovation",
//                 description:
//                   "We continuously develop new approaches to address evolving educational challenges, leveraging technology and creative thinking.",
//                 color: "from-purple-500 to-pink-500",
//               },
//             ].map((value, index) => (
//               <div
//                 key={index}
//                 className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center transform transition-all duration-500 hover:-translate-y-2"
//               >
//                 <div
//                   className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center text-white mx-auto mb-6`}
//                 >
//                   {value.icon}
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-800 mb-4">
//                   {value.title}
//                 </h3>
//                 <p className="text-gray-600 leading-relaxed">
//                   {value.description}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA Section */}
//       <section className="py-16 md:py-24 bg-gradient-to-r from-blue-600 to-purple-700 text-white">
//         <div className="container mx-auto px-4 text-center">
//           <h2 className="text-3xl md:text-4xl font-bold mb-6">
//             Join Us in Transforming Education
//           </h2>
//           <p className="text-xl mb-10 max-w-3xl mx-auto">
//             Whether you&apos;re a school, corporate partner, or individual
//             supporter, together we can create meaningful change in education.
//           </p>
//           <div className="flex flex-col sm:flex-row justify-center gap-6">
//             <Link href="/csr">
//               <button className="bg-white text-blue-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
//                 Partner With Us
//               </button>
//             </Link>
//             <Link href="/csr">
//               <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1">
//                 Learn More
//               </button>
//             </Link>
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us - SAS Constructions",
  description:
    "Learn about SAS Constructions - a premier construction company with 25+ years of excellence in residential, commercial, and industrial projects.",
};

export default function AboutPage() {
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
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-fade-in">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              SAS Constructions
            </span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Building dreams with excellence, integrity, and innovation since
            1999
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Founder/CEO Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Building Trust. Shaping the Future.
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Founder Photo */}
            <div className="order-1">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-square bg-gradient-to-br from-orange-100 to-yellow-100 rounded-2xl flex items-center justify-center relative overflow-hidden">
                  <div className="w-full h-full flex items-center justify-center bg-gray-200">
                    <Image
                      src="/images/founder.jpg"
                      width={500}
                      height={500}
                      className="w-full h-full object-cover"
                      priority={false}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Founder Information */}
            <div className="order-2">
              <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                Our Company
              </h3>
              <p className="text-lg text-orange-600 font-medium mb-6">
                Visionary Builders | Construction Experts
              </p>

              <p className="text-gray-600 mb-6 leading-relaxed">
               SAS Constructions is a trusted and growing construction company committed to delivering high-quality residential, commercial, and infrastructure projects. 
               With a strong focus on craftsmanship, safety, and customer satisfaction, we turn ideas into durable and elegant structures. Founded on the principles of quality, integrity, and reliability, SAS Constructions has successfully completed a wide range of projects, earning the trust of clients through consistent performance and timely delivery. 
               Our experienced team of engineers, architects, and skilled professionals work collaboratively to ensure every project meets the highest industry standards.
              </p>

              <p className="text-gray-600 mb-8 leading-relaxed">
                We believe that every structure we build reflects our commitment to excellence. 
                From planning and design to execution and final delivery, we follow a transparent and systematic approach that ensures precision, cost efficiency, and long-term value.
                At SAS Constructions, safety and sustainability are at the core of our operations. We adopt modern construction techniques, quality materials, and eco-friendly practices to create strong, safe, and sustainable spaces for the future.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-orange-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-orange-600">25+</div>
                  <div className="text-gray-600">Years Experience</div>
                </div>
                <div className="bg-yellow-50 p-4 rounded-lg">
                  <div className="text-2xl font-bold text-yellow-600">150+</div>
                  <div className="text-gray-600">Projects Completed</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Sections */}
      <section className=" bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="order-2">
              <div className="bg-orange-50 p-6 rounded-xl border border-orange-100 mb-8">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">
                  Technical Excellence & Innovation:
                </h4>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  At SAS Constructions, technical excellence is driven by innovation, precision, and modern construction practices. 
                  We leverage advanced engineering solutions, high-quality materials, and contemporary building technologies to deliver durable, efficient, and future-ready structures. 
                  By continuously adopting innovative methods and sustainable practices, we ensure every project meets evolving industry standards while maintaining superior craftsmanship and long-term value.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  Our technical expertise extends across multiple domains:
                </p>
                <ul className="mt-4 space-y-2">
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Advanced structural engineering and design solutions
                      </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Sustainable, eco-friendly, and energy-efficient construction practices
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-orange-500 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Smart building technologies and modern automation integration
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="order-1">
              <div className="bg-yellow-50 p-6 rounded-xl border border-yellow-100">
                <h4 className="text-xl font-semibold text-gray-800 mb-4">
                  Project Management & Client Relations:
                </h4>
                <p className="text-gray-600 mb-4 leading-relaxed">
                  At SAS Constructions, we deliver excellence through meticulous project management and a client-first approach, ensuring every project is completed on time, within budget, and to the highest quality standards. 
                  Our approach guarantees:
                </p>
                <ul className="space-y-2">
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Transparent communication throughout the project lifecycle
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Regular progress updates and site visits
                    </span>
                  </li>
                  <li className="flex items-start">
                    <span className="text-yellow-600 mr-2 mt-1">•</span>
                    <span className="text-gray-600">
                      Post-construction support and warranty services
                    </span>
                  </li>
                </ul>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  Our commitment to quality and trust helps us build long-lasting relationships with our clients and partners, delivering exceptional results every time.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who We Are */}
      <section className="py-16 md:py-24 bg-gray-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-block bg-gradient-to-r from-orange-100 to-yellow-100 text-orange-600 px-4 py-1 rounded-full text-sm font-medium mb-6">
                WHO WE ARE
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
                Building Excellence Since 1999
              </h2>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                SAS Constructions is a premier construction company
                committed to delivering exceptional quality in residential,
                commercial, and industrial projects. We believe that every
                building tells a story, and we&apos;re dedicated to creating
                structures that stand the test of time while exceeding client
                expectations.
              </p>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With over{" "}
                <span className="font-semibold text-orange-600">
                  25 years of experience
                </span>{" "}
                in the construction industry, we have established ourselves as a
                trusted partner for homeowners, businesses, and industrial
                clients looking for reliable construction solutions.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-orange-50 text-gray-900 border border-orange-100 rounded-lg px-4 py-2">
                  <span className="font-semibold text-orange-600">25+</span>{" "}
                  Years Experience
                </div>
                <div className="bg-yellow-50 text-gray-900 border border-yellow-100 rounded-lg px-4 py-2">
                  <span className="font-semibold text-yellow-600">150+</span>{" "}
                  Projects Completed
                </div>
                <div className="bg-red-50 text-gray-900 border border-red-100 rounded-lg px-4 py-2">
                  <span className="font-semibold text-red-600">98%</span> Client
                  Satisfaction
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <div className="aspect-video rounded-2xl flex items-center justify-center relative overflow-hidden">
                  {/* Background Image */}
                  <img
                    src="/images/construction-site.jpg"
                    alt="Construction Excellence"
                    className="absolute inset-0 w-full h-full object-cover"
                  />

                  {/* Overlay Content */}
                  <div className="relative z-10 text-center text-white p-8">
                    <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg
                        className="w-12 h-12"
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
                    <p className="text-lg font-semibold">
                      Construction Excellence
                    </p>
                    <p className="text-sm opacity-80 mt-2">
                      Building legacies, one project at a time
                    </p>
                  </div>

                  {/* Optional overlay gradient for readability */}
                  <div className="absolute inset-0 bg-black/25"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Vision & Mission
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Guiding principles that drive our commitment to construction
              excellence
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-5xl mx-auto">
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-yellow-500 rounded-xl flex items-center justify-center text-white text-3xl mb-6">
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
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  ></path>
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Vision
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To be the most trusted and respected construction company, known
                for innovation, quality, and reliability. We envision creating
                architectural marvels that enhance communities and stand as
                testaments to superior craftsmanship for generations.
              </p>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 transform transition-all duration-500 hover:-translate-y-2">
              <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-orange-500 rounded-xl flex items-center justify-center text-white text-3xl mb-6">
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
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  ></path>
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-4">
                Our Mission
              </h3>
              <p className="text-gray-600 leading-relaxed">
                To deliver exceptional construction services through innovation,
                quality craftsmanship, and client-focused solutions. We aim to
                build sustainable structures that meet the evolving needs of our
                clients while adhering to the highest standards of safety and
                environmental responsibility.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-gray-200">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              The principles that guide everything we do at Maharaja
              Constructions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                icon: (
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
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                ),
                title: "Quality Excellence",
                description:
                  "We never compromise on quality. From materials to workmanship, every aspect of our construction meets the highest industry standards.",
                color: "from-orange-500 to-yellow-500",
              },
              {
                icon: (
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
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                ),
                title: "Timely Delivery",
                description:
                  "We respect our clients' time. Our project management ensures strict adherence to timelines without compromising on quality.",
                color: "from-green-500 to-emerald-500",
              },
              {
                icon: (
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
                      d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                    ></path>
                  </svg>
                ),
                title: "Integrity & Transparency",
                description:
                  "We believe in honest communication, transparent pricing, and ethical business practices that build lasting client relationships.",
                color: "from-blue-500 to-cyan-500",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 text-center transform transition-all duration-500 hover:-translate-y-2"
              >
                <div
                  className={`w-16 h-16 bg-gradient-to-br ${value.color} rounded-xl flex items-center justify-center text-white mx-auto mb-6`}
                >
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety Commitment */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-600 to-yellow-700 text-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                Our Safety Commitment
              </h2>
              <div className="w-24 h-1 bg-white/50 mb-6"></div>
              <p className="text-xl mb-8 leading-relaxed">
                At SAS Constructions, safety is our top priority. We
                maintain a zero-accident policy through:
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0"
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
                  <span>Regular safety training for all workers</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0"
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
                  <span>Strict compliance with safety regulations</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0"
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
                  <span>Regular safety audits and inspections</span>
                </li>
                <li className="flex items-start">
                  <svg
                    className="w-6 h-6 text-green-300 mr-3 mt-1 flex-shrink-0"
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
                  <span>
                    Personal protective equipment for all site personnel
                  </span>
                </li>
              </ul>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-8 rounded-2xl inline-block">
                <div className="text-5xl font-bold mb-4">500+</div>
                <div className="text-xl">Safety Trained Workers</div>
                <div className="mt-4 text-lg">Zero Major Accidents</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-700 to-yellow-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Build Your Dream Project With Us
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Whether you&apos;re planning a residential home, commercial complex,
            or industrial facility, we have the expertise to bring your vision
            to life.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link href="/contact">
              <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl">
                Start Your Project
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
    </>
  );
}
