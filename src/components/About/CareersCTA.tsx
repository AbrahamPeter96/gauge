// components/CareersCTA.tsx
import React from 'react';
import { Briefcase, MessageSquare, Code, BookOpen, Shield, Users, Mail } from 'lucide-react';

const links = [
    { name: 'Careers', icon: Briefcase },
    { name: 'Blog', icon: MessageSquare },
    { name: 'Documentation', icon: Code },
    { name: 'Guides', icon: BookOpen },
    { name: 'Security', icon: Shield },
    { name: 'Customers', icon: Users },
    { name: 'Contact Us', icon: Mail },
];

const CareersCTA = () => {
  return (
    <div className="bg-black text-white py-20 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Link Grid */}
        <div className="border border-gray-800 rounded-xl p-8 grid grid-cols-3 md:grid-cols-7 gap-6 text-center">
            {links.map((link) => (
                <a 
                    key={link.name}
                    href={`/${link.name.toLowerCase().replace(' ', '-')}`} 
                    className="flex flex-col items-center group transition-transform duration-300 hover:Scale-105"
                >
                    <link.icon className="w-6 h-6 text-blue-400 mb-2" />
                    <span className="text-xs text-gray-300 group-hover:text-white font-medium">
                        {link.name}
                    </span>
                </a>
            ))}
        </div>

        {/* Main CTA */}
        <div className="text-center mt-20">
          <h2 className="text-5xl font-extrabold mb-8">
            The future of your industry starts here
          </h2>
          <a
            href="/careers"
            className="inline-block px-8 py-3 bg-white text-black text-lg font-semibold rounded-lg transition-colors hover:bg-gray-200"
          >
            Join the Team
          </a>
        </div>
      </div>
    </div>
  );
};

export default CareersCTA;