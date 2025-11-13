"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import fallback from "../../../public/logo1.png";

const transition = {
  duration: 0.2,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

const contentTransition = {
  duration: 0.25,
  ease: [0.4, 0, 0.2, 1] as [number, number, number, number],
};

// 🔹 MenuItem — stable hover + invisible bridge (fixes flicker)
export const MenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string | null) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  const isActive = active === item;

  return (
    <div
      className="relative"
      onMouseEnter={() => setActive(item)}
      onMouseLeave={() => setActive(null)}
    >
      {/* Menu Label */}
      <motion.p
        transition={{ duration: 0.2 }}
        className="cursor-pointer text-white hover:opacity-90"
      >
        {item}
      </motion.p>

      {/* Invisible hover bridge to prevent flicker */}
      {isActive && children && (
        <div
          className="fixed top-[3.3rem] left-0 w-full h-6 z-40"
          onMouseEnter={() => setActive(item)}
          onMouseLeave={() => setActive(null)}
        />
      )}

      {/* Dropdown */}
      <AnimatePresence mode="sync">
        {isActive && children && (
          <motion.div
            key={item}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 z-50"
            onMouseEnter={() => setActive(item)}
            onMouseLeave={() => setActive(null)}
          >
            <motion.div
              initial={{ y: -4 }}
              animate={{ y: 0 }}
              transition={contentTransition}
              className="relative bg-black backdrop-blur-[56px] rounded-xl border border-white/15 shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
              style={{
                backdropFilter: "blur(56px) saturate(150%)",
                WebkitBackdropFilter: "blur(56px) saturate(150%)",
              }}
            >
              <div className="p-6 w-max">{children}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// 🔹 Main Menu wrapper
export const Menu = ({
  setActive,
  children,
}: {
  setActive: (item: string | null) => void;
  children: React.ReactNode;
}) => (
  <nav
    onMouseLeave={() => setActive(null)}
    className="relative flex justify-center items-center space-x-10 bg-black/70 shadow-lg backdrop-blur-xl px-10 py-4 z-40"
  >
    {children}
  </nav>
);

// 🔹 Product card (used inside dropdown)
export const ProductItem = ({
  title,
  description,
  href,
  src,
}: {
  title: string;
  description?: string;
  href?: string;
  src?: string;
}) => (
  <Link
    href={href ?? "#"}
    className="flex items-start space-x-3 p-3 rounded-lg transition-all duration-150 hover:bg-white/[0.40] group"
  >
    <Image
      src={src || fallback}
      width={48}
      height={48}
      alt={title}
      className="shrink-0 rounded-md shadow-sm"
    />
    <div>
      <h4 className="text-base font-medium text-white mb-1 transition-colors duration-150 group-hover:text-gray-200">{title}</h4>
      {description && (
        <p className="text-neutral-500 text-sm max-w-[20rem] leading-relaxed">{description}</p>
      )}
    </div>
  </Link>
);

// 🔹 HoveredLink (for simple text links)
export const HoveredLink = ({
  children,
  href = "#",
}: {
  children: React.ReactNode;
  href?: string;
}) => (
  <Link
    href={href}
    className="text-neutral-400 hover:text-white transition-colors duration-150"
  >
    {children}
  </Link>
);

// 🔹 CenteredMenuItem (for centered dropdowns like Resources)
export const CenteredMenuItem = ({
  setActive,
  active,
  item,
  children,
}: {
  setActive: (item: string | null) => void;
  active: string | null;
  item: string;
  children?: React.ReactNode;
}) => {
  const isActive = active === item;

  return (
    <div
      className="relative"
      onMouseEnter={() => setActive(item)}
      onMouseLeave={() => setActive(null)}
    >
      <motion.p
        transition={transition}
        className="cursor-pointer text-white hover:opacity-90 transition-opacity"
      >
        {item}
      </motion.p>

      {isActive && children && (
        <div
          className="fixed top-[3.3rem] left-0 w-full h-6 z-40"
          onMouseEnter={() => setActive(item)}
          onMouseLeave={() => setActive(null)}
        />
      )}

      <AnimatePresence mode="sync">
        {isActive && children && (
          <motion.div
            key={item}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={transition}
            className="fixed top-[4.5rem] left-1/2 -translate-x-1/2 z-50"
            onMouseEnter={() => setActive(item)}
            onMouseLeave={() => setActive(null)}
          >
            <motion.div
              initial={{ y: -4 }}
              animate={{ y: 0 }}
              transition={contentTransition}
              className="relative bg-black/80 backdrop-blur-[56px] rounded-xl border border-white/15 shadow-[0_8px_30px_rgb(0,0,0,0.5)]"
              style={{
                backdropFilter: "blur(56px) saturate(150%)",
                WebkitBackdropFilter: "blur(56px) saturate(150%)",
              }}
            >
              <div className="p-6">{children}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
