"use client";
import React, { act, useState } from "react";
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
  X,
  ChevronDown,
  LucideIcon,
  MenuIcon,
} from "lucide-react";
import {
  CenteredMenuItem,
  HoveredLink,
  Menu,
  MenuItem,
  ProductItem,
} from "../ui/navbar-menu2";
import { cn } from "@/lib/utils";
// import logo from '/images/logo1.png'
import Image, { StaticImageData } from "next/image";

type SubItemType = {
  name: string;
  desc: string;
  image: string;
  href?: string;
};

type ProductItemType = {
  name: string;
  href?: string;
  desc: string;
  image: string;
  isMain: boolean;
  subItems?: SubItemType[];
};
// import engine from '../../../public/images/NavMenu/engine.webp';
// import genai from '../../../public/images/NavMenu/genai.webp';
// import physicalai  from '/images/NavMenu/physical-ai.png';
// import govai from '/images/NavMenu/gov.webp';
// import automotive from '/images/NavMenu/automotive.png';
// import scaledonovan from '/images/NavMenu/donovan.webp';
// import scalegen from '/images/NavMenu/platform.webp';
// import evaluate from '/images/NavMenu/evaluation.webp';
// import devs from '/images/NavMenu/devs.webp';
// import publics from '/images/NavMenu/public.png';
// import enterprise from '/images/NavMenu/enterprise.png';
// import web from '/images/NavMenu/web.png';
// import showdown from '/images/NavMenu/showdown.png';
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
// import entblog from '/images/NavMenu/entblog.png';
// import expdata from '/images/NavMenu/expdata.png';

const ProductsData: {
  title: string;
  items: ProductItemType[];
}[] = [
  {
    title: "BUILD AI",
    items: [
      {
        name: "Gauge Data Engine",
        href: "/gauge-data-engineer",
        desc: "Data for training models",
        image: "/images/NavMenu/engine.webp",
        isMain: true,
        subItems: [
          {
            name: "For Generative AI",
            desc: "Supervised fine-tuning and RLHF",
            image: "/images/NavMenu/genai.webp",
          },
          {
            name: "For Physical AI",
            desc: "Powering next-gen robotics",
            image: "/images/NavMenu/physical-ai.png",
          },
          {
            name: "For Government",
            desc: "High-quality data for public sector",
            image: "/images/NavMenu/gov.webp",
          },
          {
            name: "For Automotive",
            desc: "Unlock L2 to L5 autonomy",
            image: "/images/NavMenu/automotive.png",
          },
        ],
      },
    ],
  },
  {
    title: "APPLY AI",
    items: [
      {
        name: "Gauge Donovan",
        href: "/gauge-donovan",
        desc: "Mission-critical Agentic AI",
        image: "/images/NavMenu/donovan.webp",
        isMain: false,
      },
      {
        name: "Gauge GenAI Platform",
        href: "#",
        desc: "Full-stack Generative AI",
        image: "/images/NavMenu/platform.webp",
        isMain: false,
      },
    ],
  },
  {
    title: "EVALUATE AI",
    items: [
      {
        name: "Gauge Evaluation",
        href: "/gauge-evaluation",
        desc: "Evaluation of AI models and applications",
        image: "/images/NavMenu/evaluation.webp",
        isMain: true,
        subItems: [
          {
            name: "For Model Developers",
            desc: "Model evaluations and red teaming",
            image: "/images/NavMenu/devs.webp",
          },
          {
            name: "For Public Sector",
            desc: "Evaluation for AI systems",
            image: "/images/NavMenu/public.png",
          },
          {
            name: "For Enterprise",
            desc: "Monitoring for Enterprise AI apps",
            image: "/images/NavMenu/enterprise.png",
          },
        ],
      },
    ],
  },
];
const LeaderboardsData = [
  {
    title: "LeaderBoards",
    items: [
      {
        name: "SEAL Leaderboards",
        href: "#",
        desc: "Evaluatin Frontier, Agentic and Safety Capabilities",
        image: "/images/NavMenu/web.png",
      },
      {
        name: "SEAL Showdown",
        href: "#",
        desc: "Evaluation Grounded in Real-World Usage",
        image: "/images/NavMenu/showdown.png",
      },
    ],
  },
];

const ResourcesData: {
  leftColumn: { name: string; href: string; image: LucideIcon }[];
  rightColumn: { name: string; href: string; image: LucideIcon }[];
  featured: { title: string; image: string }[]; // ✅ changed type
} = {
  leftColumn: [
    { name: "About", href: "/about", image: Zap },
    { name: "Security", href: "/security", image: Shield },
    { name: "Guides", href: "/guides", image: BookOpen },
    { name: "Careers", href: "/careers", image: Briefcase },
    { name: "Research", href: "/research", image: FileText },
  ],
  rightColumn: [
    { name: "Contact Us", href: "/contact", image: Mail },
    { name: "Blog", href: "/blog", image: MessageSquare },
    { name: "Events", href: "/events", image: Calendar },
    { name: "Documentation", href: "/docs", image: Code },
    {
      name: "AI Readiness Report 2024",
      href: "/ai-report-2024",
      image: CheckSquare,
    },
  ],
  featured: [
    {
      title: "Enterprise Reinforcemant Learning with Rubrics as Rewards",
      image: "/images/NavMenu/entblog.png",
    },
    {
      title: "Expanding our Data for Physical AI",
      image: "/images/NavMenu/expdata.png",
    },
  ],
};

const CustomersData = [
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
      "META",
      "DLA Piper",
      "GAFG",
      "Howard Hughes",
    ],
  },
];

function Navbar({ className }: { className?: string }) {
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
  return (
    <>
      <div className={cn("relative inset-x-0 mx-auto z-50 mx-24", className)}>
        {/* Top Banner */}
        <div className="hidden sm:block bg-black text-white px-4 py-4 border-b border-gray-900">
          <div className="max-w-screen-xl mx-auto">
            <div className="flex items-center justify-center text-center space-x-2">
              <Image
                src="/images/logo/logo1.png"
                alt=""
                width={72}
                height={72}
              />

              <span className="text-gray-300">
                Introducing SEAL Showdown: Real People, Real Conversations, Real
                Rankings
              </span>

              <button className="text-white hover:text-gray-100 transition-color duration-300 whitespace-nowrap group">
                Visit Now{" "}
                <span className="inline-block transition-transform group-hover:translate-x-1">
                  →
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="hidden lg:flex items-center justify-between px-4 py-2">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-white">
              <Image
                src="/images/logo/logo1.png"
                width={96}
                height={96}
                alt=""
              />
            </Link>
          </div>

          {/* Menu Section - Center */}
          <div className="flex-1 flex justify-center">
            <Menu setActive={setActive}>
              <MenuItem setActive={setActive} active={active} item="Products">
                <div className="grid grid-cols-3 gap-10 p-6">
                  {ProductsData.map((column) => (
                    <div key={column.title}>
                      <h3 className="text-gray-500 text-xs uppercase mb-4 font-semibold tracking-wider">
                        {column.title}
                      </h3>
                      <div className="space-y-4">
                        {column.items.map((item) => (
                          <div key={item.name}>
                            {/* Main Item */}
                            <ProductItem
                              title={item.name}
                              description={item.desc}
                              href={item.href}
                              src={item.image}
                            />

                            {/* Sub Items - indented to the right */}
                            {item.subItems && (
                              <div className="ml-16 mt-3 space-y-3">
                                {item.subItems.map((subItem) => (
                                  <ProductItem
                                    key={subItem.name}
                                    title={subItem.name}
                                    description={subItem.desc}
                                    href={subItem.href}
                                    src={subItem.image}
                                  />
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </MenuItem>
              <MenuItem
                setActive={setActive}
                active={active}
                item="Leaderboards"
              >
                {LeaderboardsData.map((column) => (
                  <div key={column.title} className="space-y-4">
                    {column.items.map((item) => (
                      <ProductItem
                        key={item.name}
                        title={item.name}
                        description={item.desc}
                        href={item.href}
                        src={item.image}
                      />
                    ))}
                  </div>
                ))}
              </MenuItem>

              <MenuItem setActive={setActive} active={active} item="Customers">
                <div className="p-6 w-[900px]">
                  <div className="grid grid-cols-3 gap-12">
                    {CustomersData.map((column) => {
                      const isEnterprise = column.title === "ENTERPRISES";

                      const half = Math.ceil(column.customers.length / 2);
                      const leftCustomers = isEnterprise
                        ? column.customers.slice(0, half)
                        : [];
                      const rightCustomers = isEnterprise
                        ? column.customers.slice(half)
                        : [];

                      return (
                        <div key={column.title} className="flex flex-col">
                          <h3 className="text-gray-400 text-xs uppercase mb-4 font-semibold tracking-wider">
                            {column.title}
                          </h3>

                          {isEnterprise ? (
                            <div className="grid grid-cols-2  gap-x-8 gap-y-2 flex-1">
                              <div className="flex flex-col space-y-8">
                                {leftCustomers.map((customer) => (
                                  <HoveredLink
                                    key={customer}
                                    href={`/customers/${customer
                                      .toLowerCase()
                                      .replace(/\s/g, "-")}`}
                                  >
                                    <span className="text-white">
                                      {customer}
                                    </span>
                                  </HoveredLink>
                                ))}
                              </div>

                              <div className="flex flex-col space-y-8 ">
                                {rightCustomers.map((customer) => (
                                  <HoveredLink
                                    key={customer}
                                    href={`/customers/${customer
                                      .toLowerCase()
                                      .replace(/\s/g, "-")}`}
                                  >
                                    <span className="text-white">
                                      {customer}
                                    </span>
                                  </HoveredLink>
                                ))}
                              </div>
                            </div>
                          ) : (
                            <div className="flex flex-col space-y-8 flex-1">
                              {column.customers.map((customer) => (
                                <HoveredLink
                                  key={customer}
                                  href={`/customers/${customer
                                    .toLowerCase()
                                    .replace(/\s/g, "-")}`}
                                >
                                  <span className="text-white">{customer}</span>
                                </HoveredLink>
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-800">
                    <Link
                      href="/customers"
                      className="flex items-center text-white hover:text-blue-400 font-semibold"
                    >
                      <span>See all Customers</span>
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </div>
                </div>
              </MenuItem>

              <MenuItem setActive={setActive} active={active} item="Resources">
                <div className="grid grid-cols-2 gap-8 p-6 w-[1100px]">
                  <div className="grid grid-cols-2 gap-4 border-r border-gray-800 pr-8">
                    <div>
                      <h3 className="text-gray-500 text-xs uppercase mb-4 font-semibold">
                        IN GAUGE
                      </h3>
                      <div className="space-y-2">
                        {ResourcesData.leftColumn.map((item) => (
                          <Link
                            key={item.name}
                            href={item.href}
                            className="flex items-center text-gray-300 hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-gray-800/70"
                          >
                            <item.image className="w-4 h-4 mr-3" />
                            {item.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2 mt-8">
                      {ResourcesData.rightColumn.map((item) => (
                        <Link
                          key={item.name}
                          href={item.href}
                          className="flex items-center text-gray-300 hover:text-white transition-colors text-sm p-2 rounded-lg hover:bg-gray-800/70"
                        >
                          <item.image className="w-4 h-4 mr-3" />
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="pl-8">
                    <h3 className="text-gray-500 text-xs uppercase mb-4 font-semibold">
                      FEATURED BLOG POSTS
                    </h3>
                    <div className="space-y-6">
                      {ResourcesData.featured.map((post, i) => (
                        <Link
                          key={i}
                          href="#"
                          className="flex items-start space-x-4 group"
                        >
                          <Image
                            src={post.image}
                            alt=""
                            width={96}
                            height={96}
                            className="w-40 rounded-lg flex-shrink-0"
                          />
                          <p className="text-white text-sm leading-snug group-hover:text-blue-400 transition-colors">
                            {post.title}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </MenuItem>
              <Link href="/enterprise">
              <MenuItem setActive={setActive} active={null} item="Enterprise">
                Enterprise
              </MenuItem>
              </Link>
              <Link href="/government"> 
              <MenuItem setActive={setActive} active={null} item="Government">
                Government
              </MenuItem>
              </Link>
              <Link href="/about">
                <MenuItem setActive={setActive} active={null} item="About">
                  About
                </MenuItem>
              </Link>
            </Menu>
          </div>

          {/* Buttons Section - Right */}
          <div className="flex items-center gap-4">
            <Link
              href="/demo"
              className="bg-white text-black py-2 px-5 rounded-md text-md font-medium transition duration-300 hover:scale-105 inline-flex items-center justify-center whitespace-nowrap"
            >
              Book a Demo &rarr;
            </Link>
          </div>
        </div>
      </div>

      {/* Mobile Menu Button */}
      <div
        className={cn("relative inset-x-0 mx-auto z-50 lg:hidden ", className)}
      >
        <div className="flex items-center justify-between w-full px-4 py-3">
          {/* Logo Section */}
          <div className="flex items-center">
            <Image
              src="/images/logo/logo1.png"
              alt="Logo"
              width={64}
              height={32}
              className="w-16 h-8 object-contain"
            />
          </div>

          {/* Mobile Menu Button Section */}
          <div className="flex items-center lg:hidden">
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="text-white p-2 hover:bg-white/10 rounded-md transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <MenuIcon className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden bg-gray-900 backdrop-blur-md rounded-xl p-6 mb-4 space-y-2"
            >
              {[
                "Products",
                "Customers",
                "Resources",
                "Leaderboards",
                "Enterprise",
                "Government",
                "About",
              ].map((item) => (
                <div key={item}>
                  {["Products", "Customers", "Resources"].includes(item) ? (
                    <>
                      <button
                        onClick={() =>
                          setOpenSubmenu(openSubmenu === item ? null : item)
                        }
                        className="flex justify-between items-center w-full text-gray-300 hover:text-white transition text-base font-medium py-2"
                      >
                        {item}
                        <ChevronDown
                          className={`w-4 h-4 transform transition-transform ${
                            openSubmenu === item ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                      <AnimatePresence>
                        {openSubmenu === item && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="ml-4 mt-2 space-y-1"
                          >
                            {item === "Products" &&
                              ProductsData.map((col) => (
                                <div key={col.title} className="">
                                  <h4 className="text-gray-400 text-xs uppercase font-semibold mt-3 mb-1">
                                    {col.title}
                                  </h4>
                                  <div className="flex flex-col space-y-1">
                                    {col.items.map((prod) => (
                                      <Link
                                        key={prod.name}
                                        href={prod.href || "#"}
                                        className="flex items-center space-x-3 text-gray-300 hover:text-blue-400 text-sm py-2 px-2 rounded-md hover:bg-white/10 transition-colors"
                                        onClick={() => setMobileOpen(false)}
                                      >
                                        <Image
                                          src={prod.image}
                                          alt={prod.name}
                                          width={32}
                                          height={32}
                                          className="w-8 h-8 rounded-md object-cover"
                                        />
                                        <span className="font-medium">
                                          {prod.name}
                                        </span>
                                      </Link>
                                    ))}
                                  </div>
                                </div>
                              ))}

                            {item === "Resources" && (
                              <div className="flex flex-col space-y-2 mt-3">
                                {/* Flatten leftColumn + rightColumn */}
                                {[
                                  ...ResourcesData.leftColumn,
                                  ...ResourcesData.rightColumn,
                                ].map((prod) => (
                                  <Link
                                    key={prod.name}
                                    href={prod.href}
                                    className="flex items-center space-x-3 text-gray-200 hover:text-white px-3 py-2 rounded-md hover:bg-white/10 transition-colors"
                                    onClick={() => setMobileOpen(false)}
                                  >
                                    <prod.image className="w-5 h-5" />
                                    <span className="text-sm font-medium">
                                      {prod.name}
                                    </span>
                                  </Link>
                                ))}

                                {/* Optional: Show featured items as small previews below */}
                                <div className="mt-4 space-y-4">
                                  <h1 className="text-sm">Blogs</h1>
                                  {ResourcesData.featured.map((feat) => (
                                    <div
                                      key={feat.title}
                                      className="flex items-center space-x-3"
                                    >
                                      <Image
                                        src={feat.image}
                                        alt={feat.title}
                                        width={48}
                                        height={48}
                                        className="w-12 h-12 rounded-md object-cover"
                                      />
                                      <span className="text-xs text-gray-400 font-medium">
                                        {feat.title}
                                      </span>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {item === "Customers" &&
                              CustomersData.map((col) => (
                                <div key={col.title} className="">
                                  <h4 className="text-gray-400 text-xs uppercase font-semibold mt-3 mb-4">
                                    {col.title}
                                  </h4>
                                  <div className="flex flex-col space-y-4">
                                    {col.customers.map((prod) => (
                                      <span key={prod} className="text-sm ">
                                        {prod}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={`/${item.toLowerCase()}`}
                      className="block text-gray-300 hover:text-white transition text-base font-medium py-2"
                      onClick={() => setMobileOpen(false)}
                    >
                      {item}
                    </Link>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}

export default Navbar;
