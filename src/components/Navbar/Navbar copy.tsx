"use client";

import { useState, ReactNode } from "react";
import Link from "next/link";
import {
  Zap,
  Shield,
  BookOpen,
  Briefcase,
  FileText,
  Mail,
  MessageSquare,
  Calendar,
  Code,
  CheckSquare,
  ArrowRight,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Logo from '../../../public/images/NavMenu/logo.png';
import Image, { StaticImageData } from "next/image";
import engine from '../../../public/images/NavMenu/engine.webp';
import genai from '../../../public/images/NavMenu/genai.webp';
import physicalai  from '../../../public/images/NavMenu/physical-ai.png';
import govai from '../../../public/images/NavMenu/gov.webp';
import automotive from '../../../public/images/NavMenu/automotive.png';
import scaledonovan from '../../../public/images/NavMenu/donovan.webp';
import scalegen from '../../../public/images/NavMenu/platform.webp';
import evaluate from '../../../public/images/NavMenu/evaluation.webp';
import devs from '../../../public/images/NavMenu/devs.webp';
import publics from '../../../public/images/NavMenu/public.png';
import enterprise from '../../../public/images/NavMenu/enterprise.png';


// --- TYPES ---
type MenuItemType = {
  name: string;
  desc: string;
  image: StaticImageData;
  href?: string;
};

type MegaMenuColumn = {
  title: string;
  items: MenuItemType[];
};

// --- DATA ---
const ProductsMegaMenuData: MegaMenuColumn[] = [
  {
    title: "BUILD AI",
    items: [
      {
        name: "Scale Data Engine",
        href: "/Scale-data-engineer",
        desc: "Data for training models",
        image: engine,
      },
      {
        name: "For Generative AI",
        desc: "Supervised fine-tuning and RLHF",
        image: genai,
      },
      {
        name: "For Physical AI",
        desc: "Powering next-gen robotics",
        image: physicalai,
      },
      {
        name: "For Government",
        desc: "High-quality data for public sector",
        image: govai,
      },
      { name: "For Automotive", desc: "Unlock L2 to L5 autonomy", image: automotive },
    ],
  },
  {
    title: "APPLY AI",
    items: [
      {
        name: "Scale Donovan",
        href: "/Scale-donovan",
        desc: "Mission-critical Agentic AI",
        image: scaledonovan,
      },
      {
        name: "Scale GenAI Platform",
        desc: "Full-stack Generative AI",
        image: scalegen,
      },
    ],
  },
  {
    title: "EVALUATE AI",
    items: [
      {
        name: "Scale Evaluation",
        href: "/Scale-evaluation",
        desc: "Evaluation of AI models and applications",
        image: evaluate,
      },
      {
        name: "For Model Developers",
        desc: "Model evaluations and red teaming",
        image: devs,
      },
      {
        name: "For Public Sector",
        desc: "Evaluation for AI systems",
        image: publics,
      },
      {
        name: "For Enterprise",
        desc: "Monitoring for Enterprise AI apps",
        image: enterprise,
      },
    ],
  },
];

const CustomersMenuData = [
  {
    title: "GENERATIVE AI",
    customers: ["Cohere", "Adept", "Meta"],
  },
  {
    title: "U.S. GOVERNMENT",
    customers: ["US Army", "US Air Force", "Defense Innovation Unit", "CDAO"],
  },
  {
    title: "ENTERPRISES",
    customers: [
      "Cisco",
      "TIME",
      "GM",
      "BCG",
      "DLA Piper",
      "GAFG",
      "Howard Hughes",
    ],
  },
];

const ResourcesMenuData = {
  leftColumn: [
    { name: "About", href: "/about", image: <Zap className="w-5 h-5" /> },
    {
      name: "Security",
      href: "/security",
      image: <Shield className="w-5 h-5" />,
    },
    { name: "Guides", href: "/guides", image: <BookOpen className="w-5 h-5" /> },
    {
      name: "Careers",
      href: "/careers",
      image: <Briefcase className="w-5 h-5" />,
    },
    {
      name: "Research",
      href: "/research",
      image: <FileText className="w-5 h-5" />,
    },
  ],
  rightColumn: [
    {
      name: "Contact Us",
      href: "/contact",
      image: <Mail className="w-5 h-5" />,
    },
    {
      name: "Blog",
      href: "/blog",
      image: <MessageSquare className="w-5 h-5" />,
    },
    { name: "Events", href: "/events", image: <Calendar className="w-5 h-5" /> },
    {
      name: "Documentation",
      href: "/docs",
      image: <Code className="w-5 h-5" />,
    },
    {
      name: "AI Readiness Report 2024",
      href: "/ai-report-2024",
      image: <CheckSquare className="w-5 h-5" />,
    },
  ],
};


const MenuItem = ({ item }: { item: MenuItemType }) => (
  <a
    href={item.href || "#"}
className={`flex rounded-xl transition-all duration-200 group ${
  !["Scale Data Engine", "Scale Evaluation", "Scale GenAI Platform", "Scale Donovan"].includes(item.name)
    ? "ml-14"
    : ""
}`}

  >
    <div className="text-3xl mr-4 mt-1 flex-shrink-0">
        <Image
        src={item.image}
        alt=""
        width={48}
        height={48}
        className="rounded-lg object-cover"
      />
      </div>
    <div className="m-2">
      <p className=" text-white text-base">
        {item.name}
      </p>
      <p className="text-xs text-gray-400 leading-snug">{item.desc}</p>
    </div>
  </a>
);


const AnimatedMenuWrapper = ({ children }: { children: ReactNode }) => (
  <div className="absolute left-1/2 top-full -translate-x-1/4 mt-2 z-50 hidden group-hover:block">
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.2 }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  </div>
);

const ProductsMegaMenu = () => (
  <AnimatedMenuWrapper>
    <div className="min-w-[1180px] border-t border-gray-800 shadow-2xl p-10 rounded-xl backdrop-blur-lg bg-gray/50">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {ProductsMegaMenuData.map((column) => (
          <div key={column.title}>
            <h3 className="text-gray-500 text-sm mb-4 uppercase text-slate-100">
              {column.title}
            </h3>
            <div className="space-y-3">
              {column.items.map((item) => (
                <MenuItem key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  </AnimatedMenuWrapper>
);

const CustomersMegaMenu = () => (
  <AnimatedMenuWrapper>
    <div className="w-[800px] backdrop-blur-lg bg-gray/50 border-t border-gray-800 shadow-2xl p-10 rounded-xl">
      <div className="grid grid-cols-3 gap-10">
        {CustomersMenuData.map((column) => (
          <div key={column.title}>
            <h3 className="text-gray-500 font-extrabold tracking-widest text-sm mb-4 uppercase">
              {column.title}
            </h3>
            <div className="space-y-2">
              {column.customers.map((customer) => (
                <a
                  key={customer}
                  href={`/customers/${customer
                    .toLowerCase()
                    .replace(/\s/g, "-")}`}
                  className="block text-gray-300 hover:text-white transition-colors text-base font-medium py-1"
                >
                  {customer}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <a
        href="/customers"
        className="mt-8 pt-4 flex items-center text-white hover:text-blue-300 font-semibold transition-colors border-t border-gray-800/50"
      >
        <span className="text-lg">See all Customers</span>
        <ArrowRight className="w-5 h-5 ml-2 mt-1" />
      </a>
    </div>
  </AnimatedMenuWrapper>
);

const ResourcesMegaMenu = () => (
  <AnimatedMenuWrapper>
    <div className="w-[1180px] backdrop-blur-lg bg-gray/50 border-t border-gray-800 shadow-2xl p-8 rounded-xl">
      <div className="grid grid-cols-2">
        <div className="grid grid-cols-2 gap-x-4 pr-6 border-r border-gray-800">
          <div>
            <h3 className="text-gray-200 tracking-widest text-sm mb-4 uppercase">
              IN Gauge
            </h3>
            <div className="space-y-1">
              {ResourcesMenuData.leftColumn.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-base font-medium p-2 rounded-lg hover:bg-gray-800/70"
                >
                  <span className="mr-3">{item.image}</span>
                  {item.name}
                </a>
              ))}
            </div>
          </div>
          <div className="ml-4">
            <div className="h-9 mb-4" />
            <div className="space-y-1">
              {ResourcesMenuData.rightColumn.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="flex items-center text-gray-300 hover:text-white transition-colors text-base font-medium p-2 rounded-lg hover:bg-gray-800/70"
                >
                  <span className="mr-3">{item.image}</span>
                  {item.name}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right column */}
        <div className="bg-black text-white p-10 max-w-5xl mx-auto w-full">
          <h3 className="text-gray-500 tracking-widest text-sm mb-6 uppercase">
            FEATURED BLOG POSTS
          </h3>
          <div className="space-y-16">
            {["/images/NavMenu/blog.webp", "/images/NavMenu/seal.webp"].map(
              (src, i) => (
                <a
                  key={i}
                  href="#"
                  className="group flex items-start space-x-10"
                >
                  <div className="w-40 flex-shrink-0">
                    <img
                      src={src}
                      alt=""
                      className="rounded-lg object-cover w-full"
                    />
                  </div>
                  <p className="text-white text-lg leading-snug group-hover:text-blue-400 transition-colors">
                    {i === 0
                      ? "Expanding Our Data Engine for Physical AI"
                      : "Introducing SEAL Showdown: Real People, Real Conversations, Real Rankings"}
                  </p>
                </a>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  </AnimatedMenuWrapper>
);

// --- NAVBAR ---
const NavLinks = [
  {
    name: "Products",
    href: "#",
    isMegaMenu: true,
    menuComponent: ProductsMegaMenu,
    data: ProductsMegaMenuData,
  },
  { name: "Leaderboards", href: "#" },
  {
    name: "Resources",
    href: "#",
    isMegaMenu: true,
    menuComponent: ResourcesMegaMenu,
  },
  {
    name: "Customers",
    href: "#",
    isMegaMenu: true,
    menuComponent: CustomersMegaMenu,
  },
  { name: "Enterprise", href: "/enterprise" },
  { name: "Government", href: "/government" },
  { name: "About", href: "/about" },
];

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  return (
    <nav className="bg-black text-white px-4 md:px-8 lg:px-1 py-6 relative z-50">
      <div className="flex justify-center text-center h-12">
        <div className="">
          {/* <Image
            src={Logo}
            alt="Modern workspace showing productivity tools"
            className=""
            height={22}
            width={22}
            priority // Preloads for faster initial load
          /> */}
          <h1 className="text-white">Gauge</h1>
          </div>
          <div className="mx-2">
            <h1>Introducing SEAL Showdown: Real People, Real Conversations, Real Rankings</h1>
          </div>
          <div>
            <button>
              Visit Now →
            </button>
          </div>
          <div>

          </div>
      </div>
      <div className="mb-4 relative bottom-0 left-0 right-0 h-[1px] bg-slate-900 "></div>
      <div className="flex items-center justify-between max-w-screen-xl mx-32">
        <a href="/">
          {/* <img
            src="/images/NavMenu/Scalelogo.svg"
            alt="Gauge Logo"
            className="h-auto w-14"
          /> */}
          <h1 className="text-white text-xl">Gauge</h1>
        </a>

        {/* Desktop Links */}
        <div className="hidden lg:flex flex-grow justify-center ml-24 space-x-4">
          {NavLinks.map((item) => (
            <div key={item.name} className="relative group">
              {item.isMegaMenu ? (
                <>
                  <a
                    href={item.href}
                    className="text-sm font-medium transition-colors rounded-lg text-gray-300 hover:text-white hover:bg-gray-900/50"
                  >
                    {item.name}
                  </a>
                  <item.menuComponent />
                </>
              ) : (
                <a
                  href={item.href}
                  className="text-sm font-medium transition-colors p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-900/50"
                >
                  {item.name}
                </a>
              )}
            </div>
          ))}
        </div>

        {/* Buttons */}
        <div className="hidden lg:flex items-center space-x-4">
          <a href="/demo" className="bg-white text-black text-sm font-semibold py-2 px-5 rounded-lg transition-all hover:bg-gray-200 shadow-lg">
            Book a Demo →
          </a>
          <a
            href="/login"
            className="text-gray-300 hover:text-white transition-colors text-sm font-medium p-2 rounded-lg hover:bg-gray-900/50"
          >
            Log In
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden text-white"
        >
          {mobileOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden mt-4 bg-gray-900/80 backdrop-blur-md rounded-xl p-6 space-y-2"
          >
            {NavLinks.map((link) => (
              <div key={link.name}>
                {link.isMegaMenu ? (
                  <>
                    <button
                      onClick={() =>
                        setOpenSubmenu(
                          openSubmenu === link.name ? null : link.name
                        )
                      }
                      className="flex justify-between items-center w-full text-gray-300 hover:text-white transition text-base font-medium py-2"
                    >
                      {link.name}
                      <ChevronDown
                        className={`w-4 h-4 transform transition-transform ${
                          openSubmenu === link.name ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <AnimatePresence>
                      {openSubmenu === link.name && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="ml-4 mt-2 space-y-1"
                        >
                          {link.name === "Products" &&
                            ProductsMegaMenuData.map((col) => (
                              <div key={col.title}>
                                <h4 className="text-gray-400 text-xs uppercase font-semibold mt-3 mb-1">
                                  {col.title}
                                </h4>
                                {col.items.map((item) => (
                                  <a
                                    key={item.name}
                                    href={item.href || "#"}
                                    className="block text-gray-300 hover:text-blue-400 text-sm py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                  <Image
                                    src={item.image}
                                    alt=''
                                    width={48}
                                    height={48}
                                    className="rounded-lg object-cover"
                                  /> {item.name}
                                  </a>
                                ))}
                              </div>
                            ))}
                          {link.name === "Customers" &&
                            CustomersMenuData.map((col) => (
                              <div key={col.title}>
                                <h4 className="text-gray-400 text-xs uppercase font-semibold mt-3 mb-1">
                                  {col.title}
                                </h4>
                                {col.customers.map((c) => (
                                  <a
                                    key={c}
                                    href={`/customers/${c
                                      .toLowerCase()
                                      .replace(/\s/g, "-")}`}
                                    className="block text-gray-300 hover:text-blue-400 text-sm py-1"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    {c}
                                  </a>
                                ))}
                              </div>
                            ))}
                          {link.name === "Resources" &&
                            [
                              ...ResourcesMenuData.leftColumn,
                              ...ResourcesMenuData.rightColumn,
                            ].map((item) => (
                              <a
                                key={item.name}
                                href={item.href}
                                className="block text-gray-300 hover:text-blue-400 text-sm py-1"
                                onClick={() => setMobileOpen(false)}
                              >
                                {item.name}
                              </a>
                            ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </>
                ) : (
                  <a
                    href={link.href}
                    className="block text-gray-300 hover:text-white transition text-base font-medium py-2"
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.name}
                  </a>
                )}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-gradient-to-r from-black via-slate-800 to-black"></div>
    </nav>
  );
};

export default Navbar;
