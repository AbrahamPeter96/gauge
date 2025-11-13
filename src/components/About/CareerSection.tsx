"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

// --- Department Type ---
interface Department {
  name: string;
  href: string;
  icon: string; // URL of image
}

// --- Department Data ---
const departments: Department[] = [
  { name: "Data Science and Analytics", href: "/careers?department=Data%20Science%20and%20Analytics#jobs", icon: "/images/CareerSection/Map.webp" },
  { name: "Engineering", href: "/careers?department=Engineering#jobs", icon: "/images/CareerSection/Ring.webp" },
  { name: "Enterprise EPD", href: "/careers?department=Enterprise%20EPD#jobs", icon: "/images/CareerSection/enterprise.webp" },
  { name: "Finance", href: "/careers?department=Finance#jobs", icon: "/images/CareerSection/finance.webp" },
  { name: "Growth", href: "/careers?department=Growth#jobs", icon: "/images/CareerSection/growth.webp" },
  { name: "Horizontals", href: "/careers?department=Horizontals#jobs", icon: "/images/CareerSection/horizontal.webp" },
  { name: "Legal", href: "/careers?department=Legal#jobs", icon: "/images/CareerSection/Map.webp" },
  { name: "Marketing and Communications", href: "/careers?department=Marketing%20and%20Communications#jobs", icon: "/images/CareerSection/marketing.webp" },
  { name: "Operations", href: "/careers?department=Operations#jobs", icon: "/images/CareerSection/operation.webp" },
  { name: "People", href: "/careers?department=People#jobs", icon: "/images/CareerSection/people.webp" },
  { name: "Product and Design", href: "/careers?department=Product%20and%20Design#jobs", icon: "/images/CareerSection/product.webp" },
  { name: "Public Sector", href: "/careers?department=Public%20Sector#jobs", icon: "/images/CareerSection/public.webp" },
  { name: "Research", href: "/careers?department=Research#jobs", icon: "/images/CareerSection/research.webp" },
  { name: "Robotics", href: "/careers?department=Robotics#jobs", icon: "/images/CareerSection/robotics.webp" },
  { name: "Sales", href: "/careers?department=Sales#jobs", icon: "/images/CareerSection/sales.webp" },
  { name: "Specialist", href: "/careers?department=Specialist#jobs", icon: "/images/CareerSection/specialist.webp" },
  { name: "University", href: "/careers?department=University#jobs", icon: "/images/CareerSection/university.webp" },
];

// --- Component ---
const CareersSection = () => {
  return (
    <section className="relative bg-black text-white py-12 md:py-16 lg:py-20 px-4">
      <div className="max-w-3xl mx-auto text-center mb-8 md:mb-12 lg:mb-20 md:mt-12 flex flex-col items-center justify-center">
        <div className="text-xs leading-6 tracking-[1px] mb-3 md:mb-5 uppercase font-geist-mono">
          OPEN ROLES
        </div>
        <h2 className="font-aeonik leading-snug lg:leading-[1.25] text-2xl md:text-3xl lg:text-5xl [text-wrap:balance]">
          Careers
        </h2>
        <p className="mt-3 lg:mt-2 leading-[1.60] text-sm md:text-base lg:text-xl [text-wrap:balance] [white-space:inherit] block font-normal px-4">
          Join us as we continue to accelerate the development of AI applications.
        </p>
      </div>

      <div className="overflow-hidden w-full">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="rounded-2xl md:rounded-3xl p-6 md:p-8 lg:p-12 bg-black bg-opacity-90 backdrop-blur-[2px] border border-white border-opacity-[0.16] [box-shadow:_inset_0px_0px_12px_rgba(255,_255,_255,_0.08)]">
            <ul className="grid grid-cols-3 gap-x-3 gap-y-8 md:gap-x-4 md:gap-y-12 lg:gap-y-16 xl:gap-y-20 lg:grid-cols-9">
              {departments.map((dept, idx) => (
                <li key={idx}>
                  <Link href={dept.href} className="flex flex-col items-center">
                    <div className="relative mb-2 md:mb-4 w-12 h-12 md:w-16 md:h-16 lg:h-20">
                      <Image
                        src={dept.icon}
                        alt={`icon for ${dept.name} team`}
                        width={64}
                        height={64}
                        className="h-10 w-auto md:h-12 lg:h-16"
                      />
                    </div>
                    <p className="text-[10px] md:text-xs text-center text-white leading-tight md:leading-4 lg:text-sm">
                      {dept.name}
                    </p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CareersSection;
