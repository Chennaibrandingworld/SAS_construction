"use client";

import { useState, useEffect } from "react";
import ContactForm from "../components/common/ContactForm";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaHardHat,
  FaWhatsapp,
} from "react-icons/fa";

export default function ContactPage() {
  const [isVisible, setIsVisible] = useState(false);

  // Fade-in animation on component mount
  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <div
      className={`transition-opacity duration-1000 ${
        isVisible ? "opacity-100" : "opacity-0"
      }`}
    >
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
            Contact{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Us
            </span>
          </h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Get in touch to discuss your construction project or request a free
            consultation
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-400 mx-auto mt-8"></div>
        </div>
      </section>

      {/* Emergency Banner */}
      <section className="bg-gradient-to-r from-red-600 to-orange-600 text-white py-4">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center mb-4 md:mb-0">
              <FaHardHat className="w-6 h-6 mr-3" />
              <span className="text-lg font-semibold">
                24/7 Emergency Construction Support
              </span>
            </div>
            <div className="flex items-center">
              <FaPhone className="w-5 h-5 mr-2" />
              <span className="text-xl font-bold">+91 9943039193</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Information & Form */}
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
                  construction needs with our experts.
                </p>

                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                      <FaMapMarkerAlt className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">
                        Office Address
                      </h3>
                      <p className="text-white/80">Pudukottai,India</p>
                    </div>
                  </div>

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                      <FaPhone className="w-5 h-5" />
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
                      <FaEnvelope className="w-5 h-5" />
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

                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center mr-4">
                      <FaWhatsapp className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold mb-1">
                        WhatsApp Business
                      </h3>
                      <p className="text-white/80">+91-9962547088</p>
                      <p className="text-white/80 text-sm">
                        (For quick queries and photos)
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-10 pt-6 border-t border-white/20">
                  <div className="flex items-center mb-4">
                    <FaClock className="w-5 h-5 mr-2" />
                    <h4 className="text-lg font-semibold">Business Hours</h4>
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/80 flex justify-between">
                      <span>Monday - Friday:</span>
                      <span>8AM - 7PM</span>
                    </p>
                    <p className="text-white/80 flex justify-between">
                      <span>Saturday:</span>
                      <span>9AM - 5PM</span>
                    </p>
                    <p className="text-white/80 flex justify-between">
                      <span>Sunday:</span>
                      <span>Emergency Only</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column - Form */}
              <div className="md:w-3/5 p-10">
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  Start Your Project
                </h2>
                <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mb-8"></div>
                <p className="text-gray-600 mb-8">
                  Fill out the form below and our construction experts will get
                  back to you within 24 hours with a preliminary consultation.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 md:py-24 bg-gray-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Contact Specific Departments
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto mb-6"></div>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Connect directly with our specialized teams for faster response
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="bg-gray-700 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏠</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Residential Projects</h3>
              <p className="text-gray-300 mb-4">
                Custom homes, apartments, villas
              </p>
              <p className="text-orange-300 font-medium">
                sasconstructions@gmail.com
              </p>
            </div>

            <div className="bg-gray-700 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-yellow-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏢</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Commercial Projects</h3>
              <p className="text-gray-300 mb-4">
                Offices, malls, hotels, retail spaces
              </p>
              <p className="text-yellow-300 font-medium">
                sasconstructions@gmail.com
              </p>
            </div>

            <div className="bg-gray-700 p-8 rounded-2xl text-center">
              <div className="w-16 h-16 bg-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-2xl">🏭</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Industrial Projects</h3>
              <p className="text-gray-300 mb-4">
                Factories, warehouses, industrial parks
              </p>
              <p className="text-red-300 font-medium">
                sasconstructions@gmail.com
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-gray-100 to-orange-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Find Our Office
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-500 to-yellow-500 mx-auto"></div>
            <p className="text-xl text-gray-600 mt-6 max-w-3xl mx-auto">
              Visit our corporate office or schedule a site visit for your
              project consultation
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden shadow-xl relative">
            {/* Map overlay elements */}
            <div className="absolute top-4 right-4 bg-white px-4 py-2 rounded-lg shadow-md">
              <span className="text-orange-600 font-medium flex items-center">
                <FaMapMarkerAlt className="w-4 h-4 mr-2" />
                SAS Constructions HQ
              </span>
            </div>
          </div>

          <div className="text-center mt-12">
            <div className="flex flex-col sm:flex-row justify-center gap-6">
              <a
                href="https://maps.app.goo.gl/examplelink"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-gradient-to-r from-orange-600 to-yellow-600 hover:from-orange-700 hover:to-yellow-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl inline-flex items-center">
                  <FaMapMarkerAlt className="w-5 h-5 mr-2" />
                  Get Directions
                </button>
              </a>
              <a
                href="https://wa.me/9943039193"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white font-bold py-3 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl inline-flex items-center">
                  <FaWhatsapp className="w-5 h-5 mr-2" />
                  Chat on WhatsApp
                </button>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Site Visit CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-orange-700 to-yellow-800 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Schedule a Site Visit
          </h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto">
            Let our experts visit your site for a detailed assessment and free
            project consultation
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <a href="tel:+919943039193">
              <button className="bg-white text-orange-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl inline-flex items-center">
                <FaPhone className="w-5 h-5 mr-2" />
                Call for Site Visit
              </button>
            </a>
            <a href="mailto:sasconstructions@gmail.com">
              <button className="bg-transparent border-2 border-white hover:bg-white/10 font-bold py-4 px-8 rounded-xl transition-all duration-300 transform hover:-translate-y-1 inline-flex items-center">
                <FaEnvelope className="w-5 h-5 mr-2" />
                Email Your Requirements
              </button>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
