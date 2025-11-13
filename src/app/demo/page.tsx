'use client';

import { useState } from 'react';

export default function Demo() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    companyName: '',
    jobTitle: '',
    workEmail: '',
    country: '',
    projectBudget: '',
    services: [] as string[],
    otherDetails: ''
  });

  const [lastNameError, setLastNameError] = useState(false);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (field === 'lastName' && value) {
      setLastNameError(false);
    }
  };

  const handleCheckboxChange = (service: string) => {
    setFormData(prev => ({
      ...prev,
      services: prev.services.includes(service)
        ? prev.services.filter(s => s !== service)
        : [...prev.services, service]
    }));
  };

  const handleSubmit = () => {
    if (!formData.lastName) {
      setLastNameError(true);
      return;
    }
    console.log('Form submitted:', formData);
  };

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Form */}
          <div className="bg-zinc-900 rounded-lg p-8 h-full">
            <h1 className="text-3xl font-bold mb-4">Let's Gauge Together</h1>
            <p className="text-gray-300 mb-8 leading-relaxed">
              Join leading AI teams accelerating their ML development with Gauge.<br />
              Book a 1:1 demo with us to get started.
            </p>

            <div className="space-y-6">
              {/* Name Fields */}
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    placeholder="First name*"
                    value={formData.firstName}
                    onChange={(e) => handleInputChange('firstName', e.target.value)}
                    className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
                  />
                </div>
                <div>
                  <input
                    type="text"
                    placeholder="Last name*"
                    value={formData.lastName}
                    onChange={(e) => handleInputChange('lastName', e.target.value)}
                    className={`w-full bg-zinc-800 border ${lastNameError ? 'border-red-500' : 'border-zinc-700'} rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500`}
                  />
                  {lastNameError && (
                    <p className="text-red-500 text-sm mt-1">Please complete this required field.</p>
                  )}
                </div>
              </div>

              {/* Company and Job Title */}
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Company name*"
                  value={formData.companyName}
                  onChange={(e) => handleInputChange('companyName', e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
                />
                <input
                  type="text"
                  placeholder="Job title*"
                  value={formData.jobTitle}
                  onChange={(e) => handleInputChange('jobTitle', e.target.value)}
                  className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
                />
              </div>

              {/* Work Email */}
              <input
                type="email"
                placeholder="Work email*"
                value={formData.workEmail}
                onChange={(e) => handleInputChange('workEmail', e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
              />

              {/* Country */}
              <input
                type="text"
                placeholder="Country*"
                value={formData.country}
                onChange={(e) => handleInputChange('country', e.target.value)}
                className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500"
              />

              {/* Project Budget */}
              <div>
                <label className="block text-sm mb-4">Project Budget:*</label>
                <div className="space-y-3">
                  {['<$50k', '$50-250k', '$250k-1M', '$1M+'].map((budget) => (
                    <label key={budget} className="flex items-center space-x-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="radio"
                          name="projectBudget"
                          value={budget}
                          checked={formData.projectBudget === budget}
                          onChange={(e) => handleInputChange('projectBudget', e.target.value)}
                          className="w-5 h-5 appearance-none border-2 border-gray-500 rounded-full bg-zinc-900 checked:border-blue-500 checked:bg-blue-500 cursor-pointer"
                        />
                        {formData.projectBudget === budget && (
                          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full pointer-events-none"></div>
                        )}
                      </div>
                      <span className="text-gray-300">{budget}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Services */}
              <div>
                <label className="block text-lg mb-4">What can we help with? Select all that apply*</label>
                <div className="space-y-3 text-lg">
                  {[
                    'Data Annotation and Curation for Autonomy',
                    'Data Generation and RLHF for LLMs',
                    'Enterprise: GenAI Solutions and GenAI Platform',
                    'Model Test and Evaluation',
                    'Robotics and Data Collection',
                    'Public Sector: Defense, Government, and Non-Profits',
                    'Other'
                  ].map((service) => (
                    <label key={service} className="flex items-center space-x-3 cursor-pointer">
                      <div className="relative">
                        <input
                          type="checkbox"
                          checked={formData.services.includes(service)}
                          onChange={() => handleCheckboxChange(service)}
                          className="w-5 h-5 appearance-none border-2 border-gray-500 rounded bg-zinc-900 checked:bg-blue-500 checked:border-blue-500 cursor-pointer"
                        />
                        {formData.services.includes(service) && (
                          <svg className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-3 h-3 text-white pointer-events-none" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                            <path d="M5 13l4 4L19 7"></path>
                          </svg>
                        )}
                      </div>
                      <span className="text-gray-300 text-sm">{service}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Other Details */}
              <textarea
                placeholder="Please describe your project in detail (data type, volume, timeline, budget, etc.)*"
                value={formData.otherDetails}
                onChange={(e) => handleInputChange('otherDetails', e.target.value)}
                rows={4}
                className="w-full bg-zinc-800 border border-zinc-700 rounded px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-zinc-500 resize-none"
              />

              {/* Privacy Policy */}
              <p className="text-lg text-gray-400 leading-relaxed">
                By submitting this form, your information will be processed in accordance with our{' '}
                <span className="text-white hover:underline cursor-pointer">Privacy Policy</span>.
              </p>

              {/* Submit Button */}
              <button
                onClick={handleSubmit}
                className="bg-white text-black px-6 py-2 rounded-md font-medium hover:bg-gray-200 transition-colors"
              >
                Submit →
              </button>
            </div>
          </div>

          {/* Right Column - Testimonial & Logos */}
          <div className="flex flex-col border border-gray-800 rounded-lg h-full">
            {/* Testimonial - Takes proportional space */}
            <div className=" text-white  rounded-lg p-10 flex flex-col mb-8">
            {/* Testimonial Text */}
            <p className="text-white text-lg mb-6 leading-relaxed">
                "We're going to need a lot more investment in high-quality evals and benchmarks to help us understand the actual comparative utility of the various models. This new set of private evals and leaderboards from Gauge are great to see."
            </p>

            {/* Image under content */}
            <div className="flex items-center mb-4">
                
                <div>
                <p className="font-semibold text-lg">Nat Friedman</p>
                <p className="text-gray-400 text-sm">Entrepreneur and Investor</p>
                </div>
            </div>
            </div>

            <div className="w-[85%] mx-auto h-px bg-gradient-to-r from-transparent via-gray-700 to-transparent my-6 mb-10"></div>

            {/* Trusted By Section */}
            <div className="bg-black rounded-lg p-8">
              <p className="text-center text-gray-300 mb-8 text-base">
                Trusted by the world's most ambitious AI teams
              </p>
              
              {/* Company Logos Grid */}
              <div className="grid grid-cols-4 gap-8 items-center justify-items-center">
                <div className="text-xl font-bold">Meta</div>
                <div className="text-lg font-semibold">cohere</div>
                <div className="text-xl font-bold">Adept</div>
                <div className="bg-white text-black rounded px-3 py-1 font-bold">GM</div>
                <div className="text-lg font-bold">Brex</div>
                <div className="text-base font-bold">cisco</div>
                <div className="text-xl font-bold">TIME</div>
                <div className="text-sm">character.ai</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}