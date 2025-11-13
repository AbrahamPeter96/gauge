"use client";

import React, { useState } from "react";

const TriangleAnimation: React.FC = () => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="relative w-[500px] h-[500px] flex items-center justify-center overflow-visible"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Glow Effect */}
      <div
        className="absolute pointer-events-none"
        style={{
          width: "600px",
          height: "600px",
          background:
            "radial-gradient(circle, rgba(147, 197, 253, 0.3) 0%, transparent 70%)",
          filter: "blur(100px)",
          animation: "pulse 4s ease-in-out infinite",
        }}
      />

      {/* Triangles */}
      <div
        className="relative transition-transform duration-700 ease-out"
        style={{
          width: "500px",
          height: "500px",
          transform: isHovered ? "rotate(360deg)" : "rotate(0deg)",
        }}
      >
        <svg
          width="500"
          height="500"
          viewBox="0 0 600 600"
          className="drop-shadow-2xl"
        >
          <defs>
            <linearGradient
              id="gradientLarge"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                style={{ stopColor: "#e9d5ff", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "#67e8f9", stopOpacity: 1 }}
              />
            </linearGradient>

            <linearGradient
              id="gradientMedium"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                style={{ stopColor: "#ddd6fe", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "#5eead4", stopOpacity: 1 }}
              />
            </linearGradient>

            <linearGradient
              id="gradientSmall"
              x1="0%"
              y1="0%"
              x2="100%"
              y2="100%"
            >
              <stop
                offset="0%"
                style={{ stopColor: "#c4b5fd", stopOpacity: 1 }}
              />
              <stop
                offset="100%"
                style={{ stopColor: "#22d3ee", stopOpacity: 1 }}
              />
            </linearGradient>

            <filter id="glow">
              <feGaussianBlur stdDeviation="4" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M 200 150 L 480 150 L 480 430 Z"
            fill="url(#gradientLarge)"
            filter="url(#glow)"
            opacity="0.95"
          />
          <path
            d="M 110 270 L 290 270 L 290 450 Z"
            fill="url(#gradientMedium)"
            filter="url(#glow)"
            opacity="0.95"
          />
          <path
            d="M 70 370 L 200 370 L 200 500 Z"
            fill="url(#gradientSmall)"
            filter="url(#glow)"
            opacity="0.95"
          />
        </svg>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%,
          100% {
            opacity: 0.4;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.15);
          }
        }
      `}</style>
    </div>
  );
};

export default TriangleAnimation;
