"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

// --- Reusable Input Field ---
const InputField: React.FC<{ type: string; placeholder: string; required?: boolean }> = ({
  type,
  placeholder,
  required = true,
}) => (
  <input
    type={type}
    placeholder={placeholder}
    required={required}
    className="w-full bg-transparent border-b border-gray-900 focus:border-gray-300 text-white p-3 mb-6 transition duration-300 placeholder-gray-500 "
  />
);

// --- Reusable Select Field ---
const SelectField: React.FC<{ placeholder: string; options: string[]; required?: boolean }> = ({
  placeholder,
  options,
  required = true,
}) => (
  <select
    required={required}
    className="w-full bg-transparent border-b border-gray-600 focus:border-gray-300 text-white p-3 mb-6 transition duration-300 outline-none appearance-none"
  >
    <option value="" disabled hidden>
      {placeholder}
    </option>
    {options.map((option) => (
      <option key={option} value={option} className="text-white bg-[#1a1a1a]">
        {option}
      </option>
    ))}
  </select>
);

// --- CONTACT FORM COMPONENT ---
const ContactForm = () => {
  const [selectedReason, setSelectedReason] = useState<string | null>(null);
const [selectedServices, setSelectedServices] = useState<string[]>([
  'Data Annotation and Curation for Autonomy',
  'Enterprise: GenAI Solutions and GenAI Platform',
  'Robotics and Data Collection'
]);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Form Submitted (Simulated)");
  };

  const countries = ["United States", "Canada", "United Kingdom", "Pakistan", "Other"];
  const reasons = ["Careers", "Partnerships", "Press", "Support", "Other"];

  return (
    <motion.div
      className="w-full md:w-[480px] bg-[#1a1a1a] p-8 md:p-10 rounded-xl shadow-2xl"
      initial={{ opacity: 0, x: -50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8 }}
    >
      <h1 className="text-3xl font-bold text-white mb-4">Get in touch with Gauge</h1>

      <p className="text-gray-400 mb-6 text-sm">
        Have an inquiry for us? Please select a team you would like to reach and provide your information below.
      </p>

      <p className="text-gray-400 mb-10 text-sm">
        If you would like to get in touch with our sales team, please visit{" "}
        <a href="/demo" className="text-white underline hover:text-gray-300">
          Gauge.to/demo
        </a>
        .
      </p>

      <form onSubmit={handleSubmit}>
        {/* Name fields */}
        <div className="grid grid-cols-2 gap-x-6 mb-6">
          <input
              type="text"
              placeholder="First name*"
              className="w-full h-14 bg-zinc-800 border border-zinc-700 rounded px-4 py-1 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
            />
          <input
              type="text"
              placeholder="Last name*"
              className="w-full h-14 bg-zinc-800 border border-zinc-700 rounded px-4 py-1 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
            /> 
        </div>

        {/* Company + Job */}
        <div className="grid grid-cols-2 gap-x-6 mb-6">
          <input
              type="text"
              placeholder="Company name*"
              className="w-full h-14 bg-zinc-800 border border-zinc-700 rounded px-4 py-1 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
            />
            <input
              type="text"
              placeholder="Job Title*"
              className="w-full h-14 bg-zinc-800 border border-zinc-700 rounded px-4 py-1 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
            />        </div>

        {/* Email */}
        <input
              type="text"
              placeholder="Your work Email*"
              className="w-full h-14 bg-zinc-800 border border-zinc-700 rounded px-4 py-1 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500 mb-6"
            />

        {/* Country */}
        <SelectField placeholder="Country*" options={countries} />
<div>
  <label className="block text-lg mb-4">What can we help with? Select all that apply*</label>
  <div className="space-y-3 text-lg">
      
    {["Careers", "Partnerships", "Press", "Support", "Other"].map((service) => (
      <label key={service} className="flex items-center space-x-3 cursor-pointer">
        <div className="relative">
          <input
            type="checkbox"
            checked={selectedServices.includes(service)}
            onChange={() => {
              setSelectedServices(prev => 
                prev.includes(service) 
                  ? prev.filter(s => s !== service)
                  : [...prev, service]
              )
            }}
            className="w-5 h-5 appearance-none border-2 border-gray-500 rounded bg-zinc-900 checked:bg-blue-500 checked:border-blue-500 cursor-pointer"
          />
          {selectedServices.includes(service) && (
            <svg className="absolute top-0 left-0 w-5 h-5 p-0.5 text-white pointer-events-none" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
              <path d="M5 13l4 4L19 7"></path>
            </svg>
          )}
        </div>
        <span className="text-gray-300 text-sm">{service}</span>
      </label>
    ))}
  </div>
</div>


        {/* Project details */}
        <textarea
          placeholder="Please provide details on your project.*"
          rows={4}
          required
          className="w-full bg-transparent border-b border-gray-600 focus:border-gray-300 text-white p-3 mb-6 transition duration-300 placeholder-gray-500 outline-none resize-none"
        />

        <p className="text-xs text-gray-500 mb-4">
          By submitting this form, your information will be processed in accordance with our{" "}
          <a href="#" className="underline hover:text-gray-300">
            Privacy Policy
          </a>
          .
        </p>

        {/* Submit button */}
        <button
          type="submit"
          className="bg-gray-700 text-white font-semibold py-2 px-6 rounded-md border border-gray-500 hover:bg-gray-600 transition duration-300"
        >
          Submit →
        </button>
      </form>
    </motion.div>
  );
};

// --- RIGHT SIDE PLACEHOLDER ANIMATION ---
const AnimatedVizPlaceholder = () => (
  <motion.div
    className="w-full md:w-1/2 flex justify-center items-center h-[500px] md:h-full"
    initial={{ opacity: 0, scale: 0.8 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 1.0, delay: 0.2 }}
  >
    <div className="w-[300px] h-[300px] relative">
      <div className="absolute inset-0 bg-purple-600 rounded-full mix-blend-screen opacity-50 blur-3xl animate-pulse"></div>
      <div className="absolute inset-x-0 bottom-0 top-1/4 bg-cyan-500 rounded-full mix-blend-screen opacity-50 blur-3xl animate-pulse delay-200"></div>
      <div className="absolute inset-x-1/4 top-1/2 bottom-0 bg-pink-500 rounded-full mix-blend-screen opacity-50 blur-3xl animate-pulse delay-500"></div>
      <div className="absolute w-[200px] h-[200px] rounded-full border-4 border-white border-opacity-20 flex justify-center items-center">
        <p className="text-white text-sm">Right Side Animation</p>
      </div>
    </div>
  </motion.div>
);

// --- MAIN PAGE ---
export default function ContactUsPage() {
  return (
    <div className="min-h-screen bg-black text-white relative pt-20 md:pt-0">
      <main className="min-h-screen flex items-center justify-center p-4 md:p-12">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between">
          <ContactForm />
          <AnimatedVizPlaceholder />
        </div>
      </main>
    </div>
  );
}
