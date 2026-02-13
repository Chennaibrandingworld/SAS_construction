// import Image from "next/image";
// import Link from "next/link";
// import {
//   FaFacebookF,
//   FaTwitter,
//   FaInstagram,
//   FaLinkedinIn,
// } from "react-icons/fa";
// const Footer = () => {
//   return (
//     <footer className="bg-gradient-to-b from-blue-900 to-purple-900 text-white pt-16 pb-8">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
//           {/* Company Info */}
//           <div className="lg:col-span-1">
//             <div className="flex items-center mb-6">
//               <div className="relative mr-3">
//                 <Image
//                   src="/images/logo.jpg"
//                   alt="CKIPS Private Limited Logo"
//                   width={128} // Increased size
//                   height={128} // Increased size
//                   className="object-contain"
//                   priority
//                 />
//               </div>
//             </div>
//             <p className="mb-6 text-blue-100 leading-relaxed">
//               Empowering Education, Enabling Futures through innovative
//               solutions and strategic partnerships.
//             </p>
//             <div className="space-y-2">
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center mr-3">
//                   <span className="text-xs font-bold">15+</span>
//                 </div>
//                 <p className="text-blue-200">Years of Expertise</p>
//               </div>
//               <div className="flex items-center">
//                 <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center mr-3">
//                   <span className="text-xs font-bold">5+</span>
//                 </div>
//                 <p className="text-blue-200">Branches & Centers</p>
//               </div>
//             </div>
//           </div>

//           {/* Quick Links */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500">
//               Quick Links
//             </h4>
//             <ul className="space-y-3">
//               {[
//                 { href: "/", label: "Home" },
//                 { href: "/aboutus", label: "About Us" },
//                 { href: "/solutions", label: "Our Solutions" },
//                 { href: "/csr", label: "CSR Partnership" },
//               ].map((link) => (
//                 <li key={link.href}>
//                   <Link
//                     href={link.href}
//                     className="text-blue-100 hover:text-cyan-300 transition-all duration-300 flex items-center group"
//                   >
//                     <svg
//                       className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M9 5l7 7-7 7"
//                       ></path>
//                     </svg>
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* More Links */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500">
//               More Links
//             </h4>
//             <ul className="space-y-3">
//               {[
//                 { href: "/impact", label: "Impact & Stories" },
//                 { href: "/contact", label: "Contact Us" },
//                 { href: "#", label: "Privacy Policy" },
//                 { href: "#", label: "Terms of Service" },
//               ].map((link) => (
//                 <li key={link.href + link.label}>
//                   <Link
//                     href={link.href}
//                     className="text-blue-100 hover:text-cyan-300 transition-all duration-300 flex items-center group"
//                   >
//                     <svg
//                       className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
//                       fill="none"
//                       stroke="currentColor"
//                       viewBox="0 0 24 24"
//                     >
//                       <path
//                         strokeLinecap="round"
//                         strokeLinejoin="round"
//                         strokeWidth="2"
//                         d="M9 5l7 7-7 7"
//                       ></path>
//                     </svg>
//                     {link.label}
//                   </Link>
//                 </li>
//               ))}
//             </ul>
//           </div>

//           {/* Contact Info */}
//           <div>
//             <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-cyan-400 after:to-blue-500">
//               Contact Info
//             </h4>
//             <div className="space-y-4">
//               <div className="flex items-start">
//                 <div className="bg-blue-700 p-2 rounded-lg mr-3 flex-shrink-0">
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
//                     ></path>
//                   </svg>
//                 </div>
//                 <p className="text-blue-100">+91 9962547088</p>
//               </div>
//               <div className="flex items-start">
//                 <div className="bg-blue-700 p-2 rounded-lg mr-3 flex-shrink-0">
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
//                     ></path>
//                   </svg>
//                 </div>
//                 <p className="text-blue-100">
//                   CKinovativepublicschool@gmail.com
//                 </p>
//               </div>
//               <div className="flex items-start">
//                 <div className="bg-blue-700 p-2 rounded-lg mr-3 flex-shrink-0">
//                   <svg
//                     className="w-5 h-5"
//                     fill="none"
//                     stroke="currentColor"
//                     viewBox="0 0 24 24"
//                   >
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
//                     ></path>
//                     <path
//                       strokeLinecap="round"
//                       strokeLinejoin="round"
//                       strokeWidth="2"
//                       d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
//                     ></path>
//                   </svg>
//                 </div>
//                 <p className="text-blue-100">
//                   No:15, Third street,Nandeeswarar Colony, Nandivaram
//                   Guduvancheri
//                 </p>
//               </div>
//             </div>

//             {/* Social Media */}
//             <div className="mt-6">
//               <h5 className="text-md font-medium mb-3 text-blue-200">
//                 Follow Us
//               </h5>
//               <div className="flex space-x-3">
//                 {[
//                   {
//                     name: "Facebook",
//                     icon: <FaFacebookF />,
//                     color: "hover:text-blue-400",
//                   },
//                   {
//                     name: "Twitter",
//                     icon: <FaTwitter />,
//                     color: "hover:text-cyan-400",
//                   },
//                   {
//                     name: "Instagram",
//                     icon: <FaInstagram />,
//                     color: "hover:text-pink-400",
//                   },
//                   {
//                     name: "LinkedIn",
//                     icon: <FaLinkedinIn />,
//                     color: "hover:text-blue-300",
//                   },
//                 ].map((social) => (
//                   <a
//                     key={social.name}
//                     href="#"
//                     className={`w-10 h-10 bg-blue-800 rounded-lg flex items-center justify-center transition-all duration-300 ${social.color} hover:bg-blue-700 hover:transform hover:-translate-y-1`}
//                     aria-label={social.name}
//                   >
//                     <span className="font-medium text-sm">{social.icon}</span>
//                   </a>
//                 ))}
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Section */}
//         <div className="border-t border-blue-700 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
//           <p className="text-blue-200 text-sm mb-4 md:mb-0">
//             © {new Date().getFullYear()} CKIPS PRIVATE LIMITED. All rights
//             reserved.
//           </p>
//           <div className="text-blue-200 text-sm">
//             <span>CIN: U80900MH2023PTC123456</span>
//             <span className="mx-2">|</span>
//             <span>GST: 27AABCU9605R1ZM</span>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// };

// export default Footer;
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-orange-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="relative mr-3">
                <Image
                  src="/images/logo.jpg"
                  alt="SAS Constructions Logo"
                  width={120}
                  height={120}
                  className="object-contain"
                  priority
                />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">
                  SAS Constructions
                </h3>
                <p className="text-orange-300 text-sm">
                  Building Excellence Since 1999
                </p>
              </div>
            </div>
            <p className="mb-6 text-gray-200 leading-relaxed">
              Premier construction company delivering exceptional residential,
              commercial, and industrial projects with unmatched quality,
              reliability, and expertise.
            </p>
            <div className="space-y-2">
              <div className="flex items-center">
                <div className="w-8 h-8 bg-orange-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-xs font-bold">25+</span>
                </div>
                <p className="text-gray-200">Years of Experience</p>
              </div>
              <div className="flex items-center">
                <div className="w-8 h-8 bg-yellow-600 rounded-full flex items-center justify-center mr-3">
                  <span className="text-xs font-bold">150+</span>
                </div>
                <p className="text-gray-200">Projects Completed</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-orange-400 after:to-yellow-500">
              Quick Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us" },
                { href: "/services", label: "Services" },
                { href: "/projects", label: "Portfolio" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-gray-200 hover:text-orange-300 transition-all duration-300 flex items-center group"
                  >
                    <svg
                      className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* More Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-orange-400 after:to-yellow-500">
              More Links
            </h4>
            <ul className="space-y-3">
              {[
                { href: "/gallery", label: "Gallery" },
                { href: "/contact", label: "Contact Us" },
                { href: "#", label: "Privacy Policy" },
                { href: "#", label: "Terms of Service" },
              ].map((link) => (
                <li key={link.href + link.label}>
                  <Link
                    href={link.href}
                    className="text-gray-200 hover:text-orange-300 transition-all duration-300 flex items-center group"
                  >
                    <svg
                      className="w-3 h-3 mr-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5l7 7-7 7"
                      ></path>
                    </svg>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6 relative pb-2 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-12 after:h-0.5 after:bg-gradient-to-r after:from-orange-400 after:to-yellow-500">
              Contact Info
            </h4>
            <div className="space-y-4">
              <div className="flex items-start">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 flex-shrink-0">
                  <FaPhone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-200 font-medium">+91 9943039193</p>
                  
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 flex-shrink-0">
                  <FaEnvelope className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-200">
                    sasconstructions@gmail.com
                  </p>
                  
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-orange-600 p-2 rounded-lg mr-3 flex-shrink-0">
                  <FaMapMarkerAlt className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-gray-200">
                    Pudukottai,India
                  </p>
                 
                </div>
              </div>
            </div>

            {/* Business Hours */}
            <div className="mt-6 pt-6 border-t border-gray-700">
              <h5 className="text-md font-medium mb-2 text-gray-200">
                Business Hours
              </h5>
              <div className="space-y-1">
                <p className="text-gray-400 text-sm flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>8AM - 7PM</span>
                </p>
                <p className="text-gray-400 text-sm flex justify-between">
                  <span>Saturday:</span>
                  <span>9AM - 5PM</span>
                </p>
                <p className="text-gray-400 text-sm flex justify-between">
                  <span>Sunday:</span>
                  <span>Emergency Only</span>
                </p>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h5 className="text-md font-medium mb-3 text-gray-200">
                Follow Us
              </h5>
              <div className="flex space-x-3">
                {[
                  {
                    name: "Facebook",
                    icon: <FaFacebookF />,
                    color: "hover:bg-blue-600",
                  },
                  
                  {
                    name: "Instagram",
                    icon: <FaInstagram />,
                    color: "hover:bg-pink-600",
                  },
                  
                ].map((social) => (
                  <a
                    key={social.name}
                    href="#"
                    className={`w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center transition-all duration-300 ${social.color} hover:transform hover:-translate-y-1`}
                    aria-label={social.name}
                  >
                    <span className="text-white">{social.icon}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Certifications & Awards */}
        <div className="mt-12 pt-8 border-t border-gray-700">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h5 className="text-lg font-semibold mb-3 text-gray-200">
                Certifications
              </h5>
              <div className="flex flex-wrap gap-4">
                <div className="bg-gray-800 px-4 py-2 rounded-lg">
                  <span className="text-orange-400 font-medium">
                    ISO 9001:2015
                  </span>
                  <span className="text-gray-400 text-sm ml-2">
                    Quality Certified
                  </span>
                </div>
                <div className="bg-gray-800 px-4 py-2 rounded-lg">
                  <span className="text-orange-400 font-medium">LEED</span>
                  <span className="text-gray-400 text-sm ml-2">
                    Green Building
                  </span>
                </div>
                <div className="bg-gray-800 px-4 py-2 rounded-lg">
                  <span className="text-orange-400 font-medium">CIDC</span>
                  <span className="text-gray-400 text-sm ml-2">Registered</span>
                </div>
              </div>
            </div>
            <div className="text-center md:text-right">
              <h5 className="text-lg font-semibold mb-3 text-gray-200">
                Awards & Recognition
              </h5>
              <div className="space-y-1">
                <p className="text-gray-300">
                  🏆 Best Construction Company 2023
                </p>
                <p className="text-gray-300">
                  ⭐ Excellence in Safety Award 2022
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-300 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} SAS Constructions. All rights
            reserved.
          </p>
          <div className="text-gray-300 text-sm text-center md:text-right">
            <p className="mb-2">Building Excellence Since 1999</p>
            <div className="flex flex-wrap justify-center md:justify-end gap-4">
              
              
              <span>GST Registered</span>
              <span className="hidden md:inline">|</span>
              <span>MSME Registered</span>
            </div>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="mt-6 text-center">
          <div className="inline-flex items-center bg-orange-900/50 px-6 py-3 rounded-full">
            <FaPhone className="w-5 h-5 mr-2 text-orange-300" />
            <span className="text-gray-200 mr-2">24/7 Emergency:</span>
            <span className="text-orange-300 font-bold">+91 9943039193</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
