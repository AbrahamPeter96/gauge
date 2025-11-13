"use client";

import { useState } from "react";
import { X, Download } from "lucide-react";

// ✅ 1. Type Definition
type TeamMember = {
  id: number;
  name: string;
  title: string;
  image: string;
  detailImage: string;
  bio: string;
};

// ✅ 2. Data
const teamMembers: TeamMember[] = [
  {
    id: 1,
    name: "Vivek Shah",
    title: "Chief Executive Officer",
    image: "/images/About/vivek.jpeg",
    detailImage: "/images/About/vivek.jpeg",
    bio: "Vivek Shah is the Chief Executive Officer of Gauge, a leading innovator in digital transformation solutions. With over two decades of experience in technology strategy, product development, and organizational leadership, Vivek Shah has been instrumental in steering the company towards its vision of delivering scalable, user-centric platforms that empower businesses to thrive in the digital age.",
  },
  {
    id: 2,
    name: "Ava Thompson",
    title: "Chief Financial Officer",
    image: "/images/About/5.png",
    detailImage: "/images/About/5.png",
    bio: "Ava Thompson serves as the Chief Financial Officer at Gauge, where she leads the company’s global financial strategy, planning, and operations. With a strong focus on driving sustainable growth, Ava ensures robust financial governance, risk management, and capital allocation to support Gauge’s mission of delivering innovative solutions to its clients.",
  },
  {
    id: 3,
    name: "Chris Wilks",
    title: "SVP, Chief Growth Officer",
    image: "/images/About/4.jpeg",
    detailImage: "/images/About/ethan.jpeg",
    bio: "Ethan Reynolds serves as Senior Vice President and Chief Growth Officer at Gauge, leading the company’s global growth strategy, business development, and revenue generation initiatives. With extensive experience in scaling technology-driven enterprises, Ethan drives innovative strategies to expand market presence, optimize customer acquisition, and strengthen strategic partnerships.",
  },
  {
    id: 4,
    name: "Maria Lopez",
    title: "SVP, Chief People Officer",
    image: "/images/About/maria.jpeg",
    detailImage: "/images/About/maria.jpeg",
    bio: "Maria Lopez is the Chief People Officer and Senior Vice President at Gauge, where she leads the company’s global human resources strategy, encompassing talent acquisition, organizational development, employee engagement, and diversity, equity, and inclusion (DEI) initiatives. With a career spanning over 20 years in human capital management, Maria is dedicated to cultivating an inclusive and high-performance organizational culture that aligns with Gauge’s mission to drive innovation and excellence.",
  },
  {
    id: 5,
    name: "Arthur Morgan",
    title: "SVP & Chief Technology Officer",
    image: "/images/About/3.jpeg",
    detailImage: "/images/About/3.jpeg",
    bio: "Arthur Morgan is the Senior Vice President and Chief Technology Officer at Gauge, where he leads the company’s global technology strategy, product innovation, and engineering operations. With a deep expertise in software development, cloud infrastructure, and emerging technologies, Ryan is responsible for ensuring that Gauge delivers scalable, secure, and cutting-edge solutions to meet the evolving needs of its customers.",
  },
  {
    id: 6,
    name: "Noah Carter",
    title: "SVP, Chief Commercial Officer",
    image: "/images/About/2.jpeg",
    detailImage: "/images/About/2.jpeg",
    bio: "Noah Carter serves as Senior Vice President and Chief Commercial Officer at Gauge, where he leads the company’s global commercial strategy, sales, and business development initiatives. With extensive experience in driving revenue growth, market expansion, and customer engagement, Noah plays a key role in ensuring Gauge’s commercial operations align with long-term business objectives.",
  },
  {
    id: 7,
    name: "Micheal Brooks",
    title: "SVP, Chief Legal Officer, General Counsel & Secretary",
    image: "/images/About/1.jpeg",
    detailImage: "/images/About/1.jpeg",
    bio: "Micheal Brooks serves as Senior Vice President, Chief Legal Officer, General Counsel, and Secretary at Gauge, where she oversees all legal, regulatory, and corporate governance matters. With a wealth of experience in corporate law, compliance, and risk management, Hannah ensures that Gauge operates with integrity while navigating complex legal and regulatory landscapes.",
  },
];

// ✅ 3. Component
export default function OurTeamComponent() {
  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleMemberClick = (member: TeamMember) => {
    if (selectedMember?.id === member.id) {
      setIsAnimating(true);
      setTimeout(() => {
        setSelectedMember(null);
        setIsAnimating(false);
      }, 300);
    } else {
      setIsAnimating(true);
      setTimeout(() => {
        setSelectedMember(member);
        setIsAnimating(false);
      }, 100);
    }
  };

  const handleClose = () => {
    setIsAnimating(true);
    setTimeout(() => {
      setSelectedMember(null);
      setIsAnimating(false);
    }, 300);
  };

  const getCardPosition = () => {
    if (!selectedMember) return null;
    const index = teamMembers.findIndex((m) => m.id === selectedMember.id);
    return Math.floor(index / 3);
  };

  return (
    <div className="min-h-screen bg-black text-white py-12 md:py-16 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <h1 className="text-3xl md:text-5xl lg:text-6xl font-semibold mb-4 text-white">
            Our Executives Team
          </h1>
          <div className="w-16 md:w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        {/* Team Grid */}
        <div className="space-y-8">
          {[0, 1, 2].map((rowIndex) => (
            <div key={rowIndex}>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers
                  .slice(rowIndex * 3, rowIndex * 3 + 3)
                  .map((member: TeamMember) => (
                    <button
                      key={member.id}
                      onClick={() => handleMemberClick(member)}
                      className={`group relative bg-zinc-900 rounded-xl overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2 ${
                        selectedMember?.id === member.id
                          ? "ring-4 ring-blue-600"
                          : ""
                      }`}
                    >
                      <div className="aspect-[4/3] overflow-hidden">
                        {/* <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110"
                        /> */}
                        <img
                          src={member.image}
                          alt={member.name}
                          className="w-full h-full object-cover object-top opacity-90 group-hover:opacity-100 transition-transform duration-300 group-hover:scale-110"
                        />
                      </div>
                      <div className="p-4 md:p-6 text-left">
                        <h3 className="text-lg md:text-xl font-bold text-white mb-2">
                          {member.name}
                        </h3>
                        <p className="text-gray-400 text-xs md:text-sm">
                          {member.title}
                        </p>
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-blue-700/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  ))}
              </div>

              {/* Dropdown Detail Section */}
              {selectedMember && getCardPosition() === rowIndex && (
                <div
                  className={`mt-6 bg-zinc-900 rounded-xl overflow-hidden transition-all duration-500 ${
                    isAnimating
                      ? "opacity-0 transform -translate-y-4"
                      : "opacity-100 transform translate-y-0"
                  }`}
                >
                  <div className="relative">
                    <button
                      onClick={handleClose}
                      className="absolute top-4 right-4 z-10 p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition"
                      aria-label="Close details"
                    >
                      <X className="w-6 h-6 text-gray-300" />
                    </button>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8 p-4 md:p-6 lg:p-8">
                      {/* Image */}
                      <div className="lg:col-span-1">
                        <div className="sticky top-8">
                          <div className="aspect-[3/4] rounded-lg overflow-hidden shadow-lg">
                            <img
                              src={selectedMember.detailImage}
                              alt={selectedMember.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Details */}
                      <div className="lg:col-span-2 space-y-4 md:space-y-6">
                        <div>
                          <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                            {selectedMember.name}
                          </h2>
                          <p className="text-base md:text-lg text-blue-400 font-medium">
                            {selectedMember.title}
                          </p>
                        </div>

                        <p className="text-sm md:text-base text-gray-300 leading-relaxed">
                          {selectedMember.bio}
                        </p>

                        {/* <div className="bg-zinc-800 rounded-lg p-6">
                          <h3 className="text-xl font-bold text-white mb-3">Biography</h3>
                          <p className="text-gray-300 leading-relaxed">{selectedMember.bio}</p>
                        </div>

                        <div className="bg-zinc-800 rounded-lg p-6">
                          <h3 className="text-xl font-bold text-white mb-3">Experience</h3>
                          <p className="text-gray-300 leading-relaxed">{selectedMember.experience}</p>
                        </div>

                        <div className="bg-gradient-to-r from-amber-700/40 to-amber-900/20 rounded-lg p-6 border-l-4 border-amber-500">
                          <h3 className="text-xl font-bold text-white mb-3">Favorite Experience</h3>
                          <p className="text-amber-200 italic">{selectedMember.favorite}</p>
                        </div> */}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
