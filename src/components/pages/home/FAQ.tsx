"use client";

import { useState } from "react";
import faq from "@/assets/faq.png";

const FAQPage = () => {
  const [expandedKey, setExpandedKey] = useState<string | string[]>(["insurance"]);

  const faqItems = [
    {
      key: "services",
      label: "What services does ProHealth offer?",
      children: (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
          <p className="text-gray-700 leading-relaxed">
            ProHealth offers a comprehensive range of healthcare services including primary care, specialist
            consultations, preventive care, and telehealth appointments. Our team of experienced healthcare
            professionals is dedicated to providing you with the highest quality care.
          </p>
        </div>
      ),
    },
    {
      key: "schedule",
      label: "How do I schedule an appointment with ProHealth?",
      children: (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
          <p className="text-gray-700 leading-relaxed">
            You can schedule an appointment through our online portal, by calling our office, or through our mobile app.
            We offer flexible scheduling options including same-day appointments and evening hours to accommodate your
            busy schedule.
          </p>
        </div>
      ),
    },
    {
      key: "insurance",
      label: "Do you accept insurance?",
      children: (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
          <p className="text-gray-700 leading-relaxed">
            Yes, we accept most major insurance plans. Please check with your insurance provider or contact our office
            to confirm coverage. We also offer affordable payment plans for uninsured patients.
          </p>
        </div>
      ),
    },
    {
      key: "bring",
      label: "What should I bring to my appointment?",
      children: (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
          <p className="text-gray-700 leading-relaxed">
            Please bring a valid photo ID, your insurance card, and any relevant medical records. If this is your first
            visit, arrive 15 minutes early to complete our intake forms.
          </p>
        </div>
      ),
    },
    {
      key: "prescription",
      label: "How do I request a prescription refill?",
      children: (
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-100">
          <p className="text-gray-700 leading-relaxed">
            You can request a prescription refill through our patient portal, by calling our office, or by asking your
            pharmacist to contact us directly. Most refills are processed within 24 hours.
          </p>
        </div>
      ),
    },
  ];

  const toggleItem = (key: string) => {
    setExpandedKey(expandedKey === key ? [] : key);
  };

  return (
    <section
    id="faq"
      className="custom-container mt-[200px] relative min-h-screen py-8 sm:py-10 md:py-12 px-4 sm:px-6 lg:px-8"
      style={{
        backgroundImage: `url(${faq.src})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      {/* Overlay for better readability */}
      <div className="absolute inset-0"></div>

      <div className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Illustration Section */}
          <div className="lg:col-span-2 flex items-center justify-center">
            <div className="relative w-full h-64 sm:h-80 md:h-96">
              {/* Decorative background circles */}
              <div className="absolute inset-0 rounded-3xl opacity-50"></div>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="lg:col-span-3 bg-white/80 p-6 sm:p-8 md:p-10 backdrop-blur-[2px] h-full rounded-xl shadow-md">
            <div className="mb-8 text-center lg:text-left">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">FAQ</h1>
              <p className="text-sm sm:text-base text-gray-600">
                Find answers to common questions about ProHealth services
              </p>
            </div>

            {/* Custom Accordion */}
            <div className="space-y-3 sm:space-y-4">
              {faqItems.map((item, index) => (
                <div
                  key={item.key}
                  className="border border-gray-200 rounded-lg overflow-hidden bg-white/90 backdrop-blur-sm"
                >
                  <button
                    onClick={() => toggleItem(item.key)}
                    className="w-full px-4 sm:px-6 py-3 sm:py-4 flex items-center justify-between hover:bg-gray-50/80 transition-colors"
                  >
                    <div className="flex items-start gap-3 sm:gap-4 text-left">
                      <div className="flex-shrink-0 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-blue-100 flex items-center justify-center mt-0.5">
                        <span className="text-xs sm:text-sm font-semibold text-blue-600">{index + 1}</span>
                      </div>
                      <span className="font-medium text-gray-900 text-sm sm:text-base">{item.label}</span>
                    </div>
                    <svg
                      className={`w-4 h-4 sm:w-5 sm:h-5 text-gray-600 transition-transform ${
                        expandedKey === item.key ? "rotate-180" : ""
                      }`}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </button>
                  {expandedKey === item.key && (
                    <div className="px-4 sm:px-6 py-4 bg-gray-50/80 border-t border-gray-200">
                      <div className="ml-8 sm:ml-12">{item.children}</div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQPage;
