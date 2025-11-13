import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

// --- Updated JOBS_DATA with proper flag icons ---
const JOBS_DATA = [
  { role: 'AI Infrastructure Engineer, Agents', department: 'Research', location: 'San Francisco, CA', link: '/careers/4593508005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'AI Infrastructure Engineer, Agents', department: 'Research', location: 'New York, NY', link: '/careers/4593508005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'AI Infrastructure Engineer, Model Serving Platform', department: 'Research', location: 'San Francisco, CA', link: '/careers/4520320005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'AI Infrastructure Engineer, Model Serving Platform', department: 'Research', location: 'New York, NY', link: '/careers/4520320005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Applied AI Engineering Manager, Enterprise', department: 'Enterprise', location: 'San Francisco, CA', link: '/careers/4591411005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Applied AI Engineering Manager, Enterprise', department: 'Enterprise', location: 'New York, NY', link: '/careers/4591411005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Head of Evaluation and Oversight Research', department: 'Research', location: 'Seattle, WA', link: '/careers/4606009005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Head of Evaluation and Oversight Research', department: 'Research', location: 'New York, NY', link: '/careers/4606009005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Machine Learning Engineer, Enterprise', department: 'Enterprise', location: 'London, UK', link: '/careers/4536659005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Machine Learning Engineer, GenAI Applied ML', department: 'Research', location: 'San Francisco, CA', link: '/careers/4490301005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
  { role: 'Machine Learning Engineer, GenAI Applied ML', department: 'Research', location: 'New York, NY', link: '/careers/4490301005', departmentIcon: '/images/Research/Research.webp', flagIcon: '/images/Research/usa.svg' },
];

export const CareersSection: React.FC = () => {
  return (
    <section className="py-24 bg-black text-white">
      <div className="container mx-auto px-4 gap-16">

        {/* === Header Content === */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20">
          <h2 className="font-sans leading-snug lg:leading-[1.25] text-3xl md:text-4xl lg:text-5xl font-semibold [text-wrap:balance]">
            Join the Gauge AI Research Team
          </h2>
          <p className="mt-4 lg:mt-2 leading-[1.60] lg:text-xl font-normal text-neutral-400 [text-wrap:balance]">
            Contribute to frontier AI research at Gauge.
          </p>
          <div className="mt-8 flex items-center flex-wrap">
            <Link
              className="relative inline-block focus-visible:outline outline-white/60 rounded-xl outline-offset-[3px]"
              href="https://gauge.to/careers"
            >
              <div className="font-medium justify-center flex items-center h-full text-sm px-[17px] py-[8px] bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors group">
                View all careers
                <span className="inline-block ml-1 font-normal duration-300 transition-transform group-hover:translate-x-1">
                  →
                </span>
              </div>
            </Link>
          </div>
        </div>

        {/* === Job Listings Grid === */}
        <div className="w-full max-w-5xl mx-auto">
          <div className="bg-[#1c1d1f] rounded-xl overflow-hidden shadow-2xl border border-white/10">
            {/* Grid Header */}
            <div className="grid grid-cols-3 text-lg text-neutral-400 border-b border-white/10">
              <p className="p-4 sm:p-6 font-normal">Role</p>
              <p className="p-4 sm:p-6 font-normal">Department</p>
              <p className="p-4 sm:p-6 font-normal">Location</p>
            </div>

            {/* Job Rows */}
            <div className="job-listings">
              {JOBS_DATA.map((job, index) => (
                <Link
                  key={index}
                  href={job.link}
                  className="grid grid-cols-3 leading-6 border-t border-white/10 hover:bg-white/5 transition-colors cursor-pointer text-white"
                >
                  {/* Role */}
                  <p className="p-4 sm:p-6">{job.role}</p>

                  {/* Department */}
                  <div className="flex items-center">
                    <p className="flex items-center gap-3 p-4 sm:p-6">
                      <Image
                        alt="Department Icon"
                        loading="lazy"
                        width={20}
                        height={20}
                        className="w-5 h-5 object-contain"
                        src={job.departmentIcon}
                      />
                      {job.department}
                    </p>
                  </div>

                  {/* Location */}
                  <div className="flex items-center">
                    <p className="flex items-center gap-3 p-4 sm:p-6">
                      <Image
                        alt={`${job.location} Flag`}
                        loading="lazy"
                        width={22}
                        height={16}
                        className="w-[22px] h-4 object-contain"
                        src={job.flagIcon}
                      />
                      {job.location}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Pagination */}
          <div className="flex items-baseline justify-center gap-2 mt-8 text-xs sm:gap-4 sm:text-base">
            <button className="px-2.5 sm:px-4 py-1 sm:py-2 bg-purple-600 border border-gray-500 cursor-default text-white rounded-lg">1</button>
            <button className="px-2.5 sm:px-4 py-1 sm:py-2 border border-transparent hover:border-gray-500 text-white rounded-lg transition-colors">2</button>
            <button className="px-2.5 sm:px-4 py-1 sm:py-2 border border-transparent hover:border-gray-500 text-white rounded-lg transition-colors">3</button>
            <button className="px-2.5 sm:px-4 py-1 sm:py-2 border border-transparent hover:border-gray-500 text-white rounded-lg transition-colors">4</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
