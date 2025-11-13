"use client";

import { useState, ReactNode } from "react";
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
  LucideIcon,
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

import { MenuItem } from "../ui/navbar-menu";
import Link from "next/link";
import Logo1 from '../../../public/logo1.png';


// Aceternity UI Components
const cn = (...classes: (string | boolean | undefined)[]) => {
  return classes.filter(Boolean).join(" ");
};

const AcetrnityMenu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: ReactNode;
}) => {
  return (
    <nav
      onMouseLeave={() => setActive(null)}
      className="relative border border-transparent bg-black shadow-input flex justify-center space-x-6 px-8 py-6"
    >
      {children}
    </nav>
  );
};



const HoveredLink = ({ children, href, ...rest }: any) => {
  return (
    <Link
      {...rest}
      href={href}
      className="text-gray-300 hover:text-white transition-colors text-sm block p-2 rounded-lg hover:bg-gray-800/70"
    >
      {children}
    </Link>
  );
};

const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description: string;
  href?: string;
  src: StaticImageData;
}) => {
  return (
    <Link href={href || "#"} className="flex space-x-4 rounded-xl group transition-all duration-200">
      <Image
        src={src}
        width={48}
        height={48}
        alt={title}
        className="flex-shrink-0 rounded-lg object-cover"
      />
      <div className="flex-1">
        <h4 className="text-white text-base mb-1 group-hover:text-blue-400 transition-colors">
          {title}
        </h4>
        <p className="text-gray-400 text-xs leading-snug max-w-[200px]">
          {description}
        </p>
      </div>
    </Link>
  );
};

// Data



const ProductsData  = [
  {
    title: "BUILD AI",
    items: [
      {
        name: "Gauge Data Engine",
        href: "/gauge-data-engineer",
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
        name: "Gauge Donovan",
        href: "/gauge-donovan",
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
        name: "Gauge Evaluation",
        href: "/gauge-evaluation",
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

const CustomersData  = [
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

// const ResourcesData = {
//   leftColumn: [
//     { name: "About", href: "/about", image: <Zap className="w-5 h-5" /> },
//     {
//       name: "Security",
//       href: "/security",
//       image: <Shield className="w-5 h-5" />,
//     },
//     { name: "Guides", href: "/guides", image: <BookOpen className="w-5 h-5" /> },
//     {
//       name: "Careers",
//       href: "/careers",
//       image: <Briefcase className="w-5 h-5" />,
//     },
//     {
//       name: "Research",
//       href: "/research",
//       image: <FileText className="w-5 h-5" />,
//     },
//   ],
//   rightColumn: [
//     {
//       name: "Contact Us",
//       href: "/contact",
//       image: <Mail className="w-5 h-5" />,
//     },
//     {
//       name: "Blog",
//       href: "/blog",
//       image: <MessageSquare className="w-5 h-5" />,
//     },
//     { name: "Events", href: "/events", image: <Calendar className="w-5 h-5" /> },
//     {
//       name: "Documentation",
//       href: "/docs",
//       image: <Code className="w-5 h-5" />,
//     },
//     {
//       name: "AI Readiness Report 2024",
//       href: "/ai-report-2024",
//       image: <CheckSquare className="w-5 h-5" />,
//     },
//   ],
// };



// Main Navbar

const ResourcesData: {
  leftColumn: { name: string; href: string; image: LucideIcon }[];
  rightColumn: { name: string; href: string; image: LucideIcon }[];
  featured: { title: string; image: string }[];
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
    { name: "AI Readiness Report 2024", href: "/ai-report-2024", image: CheckSquare },
  ],
  featured: [
    {
      title: "Getting Started with AI in Your Organization",
      image: "/path/to/image1.jpg"
    },
    {
      title: "Best Practices for AI Implementation",
      image: "/path/to/image2.jpg"
    },
    {
      title: "AI Security and Compliance Guide",
      image: "/path/to/image3.jpg"
    },
  ]
};


export default function Navbar() {
  const [active, setActive] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  return (
    <>
      {/* Top Banner */}
<div className="hidden sm:block bg-black text-white px-4 py-4 border-b border-gray-900">
  <div className="max-w-screen-xl mx-auto">
    <div className="flex items-center justify-center text-center space-x-2">
      <Image
      src={Logo1}
      alt=""
      width={72}
      height={72}
      />

      <span className="text-gray-300">
        Introducing SEAL Showdown: Real People, Real Conversations, Real Rankings
      </span>
      
      <button className="text-white hover:text-gray-100 transition-color duration-300 whitespace-nowrap group">
        Visit Now <span className="inline-block transition-transform group-hover:translate-x-1">→</span>
      </button>
    </div>
  </div>
</div>

      {/* Main Navbar */}
      <div className="bg-black text-white px-4 md:px-8 relative z-50">
        <div className="flex items-center justify-between max-w-screen-xl mx-auto py-4">
          <Link href="/" className="text-xl font-bold">
              <Image
                src={Logo1}
                alt=""
                width={92}
                height={92}
              />
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:block flex-1 mx-8">
            <AcetrnityMenu setActive={setActive}>
              {/* Products */}
              <CenteredMenuItem setActive={setActive} active={active} item="Products">

                <div className=" grid grid-cols-3 gap-10 p-6 w-auto ">
                  {ProductsData.map((column) => (
                    <div key={column.title}>
                      <h3 className="text-gray-500 text-xs uppercase mb-4 font-semibold tracking-wider">
                        {column.title}
                      </h3>
                      <div className="space-y-4">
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
                    </div>
                  ))}
                </div>
              </CenteredMenuItem>

              {/* Leaderboards */}
             <div className="relative">
                  <Link
                    href="" 
                    className="cursor-pointer text-white hover:opacity-[0.9] dark:text-white block"
                  >
                    Leaderboards
                  </Link>
                </div>

              {/* Resources */}
              <CenteredMenuItem setActive={setActive} active={active} item="Resources">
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
                        <Link key={i} href="#" className="flex items-start space-x-4 group">
                          <img
                            src={post.image}
                            alt=""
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
              </CenteredMenuItem>



              {/* Customers */}
              <MenuItem setActive={setActive} active={active} item="Customers">
                <div className="p-6 w-[900px]">
                  <div className="grid grid-cols-3 gap-10 mb-6">
                    {CustomersData.map((column) => {
                    const isEnterprise = column.title === "ENTERPRISES";
                    
                    // Split customers into two equal halves if Enterprise
                    const half = Math.ceil(column.customers.length / 2);
                    const leftCustomers = isEnterprise ? column.customers.slice(0, half) : [];
                    const rightCustomers = isEnterprise ? column.customers.slice(half) : [];

                    return (
                      <div key={column.title}>
                        <h3 className="text-gray-500 text-xs uppercase mb-4 font-semibold tracking-wider">
                          {column.title}
                        </h3>

                        {isEnterprise ? (
                          <div className="grid grid-cols-2 gap-12 w-[300px]">
                            <div className="space-y-2">
                              {leftCustomers.map((customer) => (
                                <HoveredLink
                                  key={customer}
                                  href={`/customers/${customer.toLowerCase().replace(/\s/g, "-")}`}
                                >
                                  {customer}
                                </HoveredLink>
                              ))}
                            </div>
                            <div className="space-y-2">
                              {rightCustomers.map((customer) => (
                                <HoveredLink
                                  key={customer}
                                  href={`/customers/${customer.toLowerCase().replace(/\s/g, "-")}`}
                                >
                                  {customer}
                                </HoveredLink>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            {column.customers.map((customer) => (
                              <HoveredLink
                                key={customer}
                                href={`/customers/${customer.toLowerCase().replace(/\s/g, "-")}`}
                              >
                                {customer}
                              </HoveredLink>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  </div>
                  <Link
                    href="/customers"
                    className="flex items-center text-white hover:text-blue-400 font-semibold pt-4 border-t border-gray-800"
                  >
                    <span>See all Customers</span>
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </div>
              </MenuItem>

              {/* Simple Links */}
              
              <div className="relative">
                  <Link
                    href="" 
                    className="cursor-pointer text-white hover:opacity-[0.9] dark:text-white block"
                  >
                    Enterprise
                  </Link>
                </div>

              <div className="relative">
                  <Link
                    href="" 
                    className="cursor-pointer text-white hover:opacity-[0.9] dark:text-white block"
                  >
                    Government
                  </Link>
                </div>

              <div className="relative">
                  <Link
                    href="/about" 
                    className="cursor-pointer text-white hover:opacity-[0.9] dark:text-white block"
                  >
                    About
                  </Link>
                </div>
            </AcetrnityMenu>
          </div>

          {/* Desktop Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <Link
              href="/demo"
              className="bg-white text-black text-sm font-semibold py-2 px-5 rounded-lg hover:bg-gray-200 transition-all shadow-lg"
            >
              Book a Demo →
            </Link>
            <Link
              href="/login"
              className="text-gray-300 hover:text-white transition-colors text-sm font-medium p-2 rounded-lg hover:bg-gray-900/50"
            >
              Log In
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden text-white"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden bg-gray-900/95 backdrop-blur-md rounded-xl p-6 mb-4 space-y-2"
            >
              {["Products", "Customers", "Resources", "Leaderboards", "Enterprise", "Government", "About"].map((item) => (
                <div key={item}>
                  {["Products", "Customers", "Resources"].includes(item) ? (
                    <>
                      <button
                        onClick={() => setOpenSubmenu(openSubmenu === item ? null : item)}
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
                                <div key={col.title}>
                                  <h4 className="text-gray-400 text-xs uppercase font-semibold mt-3 mb-1">
                                    {col.title}
                                  </h4>
                                  {col.items.map((prod) => (
                                    <Link
                                      key={prod.name}
                                      href={prod.href || "#"}
                                      className="block text-gray-300 hover:text-blue-400 text-sm py-1"
                                      onClick={() => setMobileOpen(false)}
                                    >
                                      {prod.name}
                                    </Link>
                                  ))}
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


const CenteredMenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  return (
    <div onMouseEnter={() => setActive(item)} className="relative">
      <motion.p
        transition={{ duration: 0.3 }}
        className="cursor-pointer text-white hover:opacity-[0.9]"
      >
        {item}
      </motion.p>
      {active === item && (
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          className="fixed top-[9rem] left-1/2 -translate-x-1/2 pt-4 z-50"
        >
          <motion.div
            className="bg-black/50 backdrop-blur-sm rounded-2xl overflow-hidden border border-black/[0.2] shadow-xl"
          >
            <motion.div className="w-max h-full p-4">
              {children}
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};