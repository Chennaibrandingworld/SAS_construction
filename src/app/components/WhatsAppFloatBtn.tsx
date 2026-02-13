"use client";

import { useState, useEffect } from "react";
import { FaWhatsapp, FaTimes, FaComments } from "react-icons/fa";

const WhatsAppFloatBtn = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = "+919943039193"; // Replace with your WhatsApp number
  const whatsappMessage =
    "Hello, I'm interested in SAS Constructions services. Can you please provide more information?";

  // Show button after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
    window.open(url, "_blank");
  };

  const handleQuickChat = () => {
    const url = `https://wa.me/${phoneNumber}?text=Hello, I'd like to start a construction project.`;
    window.open(url, "_blank");
    setIsOpen(false);
  };

  const handleGetQuote = () => {
    const url = `https://wa.me/${phoneNumber}?text=Hello, I need a quote for my construction project.`;
    window.open(url, "_blank");
    setIsOpen(false);
  };

  const handleSiteVisit = () => {
    const url = `https://wa.me/${phoneNumber}?text=Hello, I'd like to schedule a site visit for my construction project.`;
    window.open(url, "_blank");
    setIsOpen(false);
  };

  if (!isVisible) return null;

  return (
    <>
      {/* WhatsApp Floating Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-3">
        {/* Quick Action Menu */}
        {isOpen && (
          <div className="mb-3 bg-white rounded-xl shadow-2xl p-4 min-w-[200px] animate-fade-in-up">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-bold text-gray-800">Quick Actions</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <FaTimes className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleQuickChat}
                className="w-full flex items-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-800 p-3 rounded-lg transition-all duration-200"
              >
                <FaComments className="w-4 h-4 text-green-500" />
                <span className="text-sm font-medium">Quick Chat</span>
              </button>

              <button
                onClick={handleGetQuote}
                className="w-full flex items-center gap-2 bg-orange-50 hover:bg-orange-100 text-orange-700 p-3 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v3.586L7.707 9.293a1 1 0 00-1.414 1.414l3 3a1 1 0 001.414 0l3-3a1 1 0 00-1.414-1.414L11 10.586V7z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium">Get Quote</span>
              </button>

              <button
                onClick={handleSiteVisit}
                className="w-full flex items-center gap-2 bg-blue-50 hover:bg-blue-100 text-blue-700 p-3 rounded-lg transition-all duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z"
                    clipRule="evenodd"
                  />
                </svg>
                <span className="text-sm font-medium">Site Visit</span>
              </button>
            </div>

            <div className="mt-3 pt-3 border-t border-gray-200">
              <button
                onClick={handleWhatsAppClick}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg font-medium transition-all duration-200 text-sm"
              >
                Open WhatsApp
              </button>
            </div>
          </div>
        )}

        {/* Main WhatsApp Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="relative bg-gradient-to-r from-green-500 to-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-110 hover:from-green-600 hover:to-green-700 animate-bounce-once"
          aria-label="Contact on WhatsApp"
        >
          <FaWhatsapp className="w-7 h-7" />

          {/* Notification Badge */}
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center animate-pulse">
            <span className="text-xs font-bold">1</span>
          </div>
        </button>

        {/* Call Button */}
        <a
          href="tel:+919943039193"
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-110 hover:from-orange-600 hover:to-orange-700"
          aria-label="Call Now"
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
              strokeWidth="2"
              d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
            />
          </svg>
        </a>
      </div>

      <style jsx global>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes bounce-once {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.3s ease-out;
        }

        .animate-bounce-once {
          animation: bounce-once 2s ease-in-out;
        }
      `}</style>
    </>
  );
};

export default WhatsAppFloatBtn;
