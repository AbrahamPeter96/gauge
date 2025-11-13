import React from "react";

// --- Data Structures ---

interface SubFeature {
  id: number;
  name: string;
  Icon: React.FC;
}

interface MainFeature {
  id: number;
  title: string;
  MainIcon: React.FC;
  subFeatures: SubFeature[];
}

// --- Icons ---

// 1. Text Main Icon (Clipboard/File icon)
const TextMainIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 32 32"
  >
    <g clipPath="url(#a)">
      <mask
        id="b"
        width="32"
        height="32"
        x="0"
        y="0"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
      >
        <path fill="#fff" d="M32 0H0v32h32V0Z"></path>
      </mask>
      <g mask="url(#b)">
        <path
          fillRule="evenodd"
          d="M9.553 9.01c-.352 0-.678.185-.86.486L7.554 11.39a.251.251 0 0 1-.215.122h-.586a.25.25 0 0 1-.25-.273l.456-5a.25.25 0 0 1 .25-.227h.67a.25.25 0 0 1 .177.073c.274.273.646.427 1.033.427h13.83c.388 0 .76-.154 1.034-.427a.252.252 0 0 1 .178-.073h.67a.25.25 0 0 1 .25.227l.455 5a.25.25 0 0 1-.25.273h-.586a.251.251 0 0 1-.215-.122l-1.14-1.893a1.004 1.004 0 0 0-.86-.485h-4.444V22.61c0 .837.537 1.58 1.332 1.844a.25.25 0 0 1 .172.237v.57a.25.25 0 0 1-.25.25h-6.52a.25.25 0 0 1-.25-.25v-.57a.25.25 0 0 1 .17-.237A1.944 1.944 0 0 0 14 22.61V9.01H9.553Z"
          clipRule="evenodd"
        ></path>
      </g>
    </g>
    <defs>
      <clipPath id="a">
        <path fill="#fff" d="M0 0h32v32H0z"></path>
      </clipPath>
    </defs>
  </svg>
);

// 2. Image Main Icon (Camera/Photo icon)
const ImageMainIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 32 32"
  >
    <g clipPath="url(#c)">
      <mask
        id="d"
        width="32"
        height="32"
        x="0"
        y="0"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
      >
        <path fill="#fff" d="M32 0H0v32h32V0Z"></path>
      </mask>
      <g mask="url(#d)">
        <path
          fillRule="evenodd"
          d="M26 25.5H6a2 2 0 0 1-2-2v-15a2 2 0 0 1 2-2h20a2 2 0 0 1 2 2v15a2 2 0 0 1-2 2Zm-.003-2.755L26 9a.5.5 0 0 0-.5-.5h-19A.5.5 0 0 0 6 9v13.77a.23.23 0 0 0 .417.132l2.208-3.137a.625.625 0 0 1 .511-.265h1.176l2.626-3.735a.625.625 0 0 1 .511-.265h.726c.203 0 .394.099.511.265l5.33 7.574a.38.38 0 0 0 .31.161h.29a.382.382 0 0 0 .313-.601l-1.304-1.853a.644.644 0 0 1 .015-.761l1.172-1.539a.625.625 0 0 1 .497-.246h.569c.195 0 .378.091.497.246l3.164 4.153a.255.255 0 0 0 .458-.154ZM20.5 15.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
          clipRule="evenodd"
        ></path>
      </g>
    </g>
    <defs>
      <clipPath id="c">
        <path fill="#fff" d="M0 0h32v32H0z"></path>
      </clipPath>
    </defs>
  </svg>
);

// 3. Video Main Icon (Video Playback icon)
const VideoMainIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 32 32"
  >
    <g clipPath="url(#e)">
      <mask
        id="f"
        width="32"
        height="32"
        x="0"
        y="0"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
      >
        <path fill="#fff" d="M32 0H0v32h32V0Z"></path>
      </mask>
      <g mask="url(#f)">
        <path
          fillRule="evenodd"
          d="M28.388 22.934a1 1 0 0 1-1.09-.217l-5-5a1 1 0 0 1-.293-.707v-2a1 1 0 0 1 .293-.707l5-5a1 1 0 0 1 1.707.707v12a1 1 0 0 1-.617.924ZM6.005 8.01h12a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-12a3 3 0 0 1-3-3v-10a3 3 0 0 1 3-3Z"
          clipRule="evenodd"
        ></path>
      </g>
    </g>
    <defs>
      <clipPath id="e">
        <path fill="#fff" d="M0 0h32v32H0z"></path>
      </clipPath>
    </defs>
  </svg>
);

// 4. 3D Sensor Fusion Main Icon (Hexagon/Cube/3D structure)
const SensorFusionMainIcon: React.FC = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="32"
    height="32"
    fill="currentColor"
    viewBox="0 0 32 32"
  >
    <g clipPath="url(#g)">
      <mask
        id="h"
        width="32"
        height="32"
        x="0"
        y="0"
        maskUnits="userSpaceOnUse"
        style={{ maskType: "luminance" }}
      >
        <path fill="#fff" d="M32 0H0v32h32V0Z"></path>
      </mask>
      <g mask="url(#h)">
        <path
          fillRule="evenodd"
          d="m26.499 22.114-10 5.748a1 1 0 0 1-.998 0L5.5 22.114a.998.998 0 0 1-.5-.866V10.751c0-.357.19-.688.5-.866l2.657-1.528a.498.498 0 0 1 .499.001l11.094 6.428c.155.09.25.256.25.435v2.528a.25.25 0 0 0 .378.216l2.377-1.417a.502.502 0 0 0 .245-.432v-2.778a.25.25 0 0 0-.125-.218L11.795 6.7a.251.251 0 0 1 0-.435l3.706-2.13a1 1 0 0 1 .998 0L26.5 9.885c.31.178.5.509.5.866v10.495a1 1 0 0 1-.501.868ZM11 19.152a.5.5 0 0 0-.25-.434l-3.375-1.94a.25.25 0 0 0-.375.217v3.383a.5.5 0 0 0 .25.434l3.376 1.94a.25.25 0 0 0 .374-.217v-3.383Z"
          clipRule="evenodd"
        ></path>
      </g>
    </g>
    <defs>
      <clipPath id="g">
        <path fill="#fff" d="M0 0h32v32H0z"></path>
      </clipPath>
    </defs>
  </svg>
);

// Sub-feature Icons (Simplified versions to avoid massive SVG blocks)
const FileIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5 2A1.5 1.5 0 003 3.5v13A1.5 1.5 0 004.5 18h11a1.5 1.5 0 001.5-1.5V7.621a1.5 1.5 0 00-.44-1.06l-4.12-4.122A1.5 1.5 0 0011.378 2H4.5zm2.25 8.5a.75.75 0 100 1.5h6.5a.75.75 0 100-1.5h-6.5zm0 3a.75.75 0 100 1.5h6.5a.75.75 0 100-1.5h-6.5z"
    />
  </svg>
);
const CheckMarkIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z"
    />
  </svg>
);
const PenIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M2.695 14.763l-1.262 3.154a.5.5 0 00.65.65l3.155-1.262a4 4 0 001.343-.885L17.5 5.5a2.121 2.121 0 00-3-3L3.58 13.42a4 4 0 00-.885 1.343z" />
  </svg>
);
const GlobeIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M7.75 2.75a.75.75 0 00-1.5 0v1.258c-1.204.027-2.405.12-3.599.278a.75.75 0 00.198 1.487A31.545 31.545 0 018.7 5.545 19.38 19.38 0 017 9.56a19.42 19.42 0 01-1.002-2.05.75.75 0 00-1.384.577c.42 1.007.92 1.98 1.492 2.91a19.614 19.614 0 01-3.828 4.154.75.75 0 10.945 1.164A21.116 21.116 0 007 12.331c.095.132.192.262.29.391a.751.751 0 001.194-.91 18.97 18.97 0 01-.59-.815 20.888 20.888 0 002.333-5.332c.31.031.618.068.924.108a.75.75 0 10.198-1.487 32.832 32.832 0 00-3.599-.278V2.75z" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M13 8a.75.75 0 01.671.415l4.25 8.5a.75.75 0 11-1.342.67L15.787 16h-5.573l-.793 1.585a.75.75 0 11-1.342-.67l4.25-8.5A.75.75 0 0113 8zm2.037 6.5L13 10.427 10.964 14.5h4.073z"
    />
  </svg>
);
const EOIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M6.439 3.972A.924.924 0 006 4.776v10.448c0 .326.157.637.439.804A6.967 6.967 0 0010 17c1.3 0 2.518-.355 3.561-.972a.924.924 0 00.439-.804V4.776a.924.924 0 00-.439-.804A6.968 6.968 0 0010 3c-1.3 0-2.518.355-3.561.972zM10 11a3 3 0 100-6 3 3 0 000 6zm3 3a1 1 0 11-2 0 1 1 0 012 0zm-5-1a1 1 0 100 2h1a1 1 0 100-2H8z"
    />
    <path d="M3.622 7.11C3.992 6.296 5 6.655 5 7.55v4.9c0 .896-1.008 1.255-1.378.44A6.975 6.975 0 013 10c0-1.03.223-2.008.622-2.89zm12.756 5.78c.4-.882.622-1.86.622-2.89s-.223-2.008-.622-2.89c-.37-.815-1.378-.456-1.378.44v4.9c0 .896 1.008 1.255 1.378.44z" />
  </svg>
);
const IRIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M.676 6.941A12.964 12.964 0 0110 3c3.657 0 6.963 1.511 9.324 3.941a.75.75 0 01-.008 1.053l-.353.354a.75.75 0 01-1.069-.008C15.894 6.28 13.097 5 10 5 6.903 5 4.106 6.28 2.106 8.34a.75.75 0 01-1.069.008l-.353-.354a.75.75 0 01-.008-1.053zm2.825 2.833A8.976 8.976 0 0110 7a8.976 8.976 0 016.499 2.774.75.75 0 01-.011 1.049l-.354.354a.749.749 0 01-1.072-.012A6.977 6.977 0 0010 9c-1.99 0-3.786.83-5.061 2.165a.75.75 0 01-1.073.012l-.354-.354a.75.75 0 01-.01-1.05l-.001.001zm2.82 2.84A4.99 4.99 0 0110 11c1.456 0 2.767.623 3.68 1.614a.75.75 0 01-.022 1.039l-.354.354a.75.75 0 01-1.085-.026A2.99 2.99 0 0010 13c-.88 0-1.67.377-2.22.981a.75.75 0 01-1.084.026l-.354-.354a.75.75 0 01-.021-1.039zm2.795 2.752a1.247 1.247 0 011.768 0 .75.75 0 010 1.06l-.354.354a.75.75 0 01-1.06 0l-.354-.353a.75.75 0 010-1.061z"
    />
  </svg>
);
const RadarIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1.34 9.544c-.453.252-.453.66 0 .912l7.839 4.355c.453.252 1.189.252 1.642 0l7.839-4.355c.453-.252.453-.66 0-.912l-7.84-4.355c-.453-.252-1.189-.252-1.642 0L1.34 9.544zm2.434.228c-.227.126-.227.33 0 .456l5.816 3.23a.939.939 0 00.82 0l5.816-3.23c.227-.126.227-.33 0-.456l-5.815-3.23a.94.94 0 00-.821 0l-5.816 3.23z"
    />
    <path d="M8.578 10.79c-.786-.436-.786-1.144 0-1.58.785-.436 2.059-.436 2.844 0 .786.436.786 1.144 0 1.58-.785.436-2.059.436-2.844 0z" />
  </svg>
);
const VideoIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M1 6a3 3 0 013-3h2a1 1 0 010 2H4a1 1 0 00-1 1v2a1 1 0 11-2 0V6zm18 8a3 3 0 01-3 3h-2a1 1 0 110-2h2a1 1 0 001-1v-2a1 1 0 112 0v2zM16 3a3 3 0 013 3v2a1 1 0 11-2 0V6a1 1 0 00-1-1h-2a1 1 0 110-2h2zM4 17a3 3 0 01-3-3v-2a1 1 0 112 0v2a1 1 0 001 1h2a1 1 0 110 2H4z"
    />
    <path d="M4 7a1 1 0 011-1h10a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1V7z" />
  </svg>
);
const AudioIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path d="M18 15c0 .552-3.582 1-8 1s-8-.448-8-1 3.582-1 8-1 8 .448 8 1z" />
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.756 5c.197.074.467.149.807.217.863.173 2.079.283 3.437.283 1.358 0 2.574-.11 3.438-.283.34-.068.609-.143.806-.217a5.305 5.305 0 00-.806-.217C12.573 4.61 11.357 4.5 10 4.5s-2.574.11-3.437.283A5.35 5.35 0 005.756 5zm.61-1.197C7.312 3.613 8.596 3.5 10 3.5c1.403 0 2.688.113 3.634.303.468.093.88.21 1.187.356.152.072.305.163.427.282.123.12.252.308.252.559 0 .25-.13.44-.252.56-.122.118-.275.21-.427.281-.307.145-.719.263-1.187.356-.946.19-2.23.303-3.634.303-1.403 0-2.688-.113-3.634-.303-.468-.093-.88-.21-1.187-.356a1.569 1.569 0 01-.427-.282A.783.783 0 014.5 5c0-.25.13-.44.252-.56.122-.118.275-.21.427-.281.307-.145.719-.263 1.187-.356zM3.998 10c.292-.075.669-.147 1.123-.212C6.358 9.61 8.083 9.5 10 9.5c1.917 0 3.642.111 4.879.288.454.065.831.137 1.123.212-.292.075-.669.147-1.123.212-1.237.177-2.962.288-4.879.288-1.917 0-3.642-.111-4.879-.288A10.689 10.689 0 013.998 10zm.982-1.202C6.276 8.613 8.05 8.5 10 8.5c1.949 0 3.724.113 5.02.298.645.092 1.193.205 1.59.339.195.066.384.147.534.251.132.092.356.29.356.612s-.224.52-.356.611c-.15.105-.339.186-.534.252-.397.134-.945.247-1.59.34-1.296.184-3.071.297-5.02.297-1.949 0-3.724-.113-5.02-.298-.645-.092-1.193-.205-1.59-.339a2.148 2.148 0 01-.534-.252c-.132-.091-.356-.29-.356-.611 0-.322.224-.52.356-.612.15-.104.339-.185.534-.251.397-.134.945-.247 1.59-.34z"
    />
  </svg>
);
const LiDARIcon: React.FC = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 20 20"
  >
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M9.638 1.093a.75.75 0 01.724 0l2 1.104a.75.75 0 11-.724 1.313L10 2.607l-1.638.903a.75.75 0 11-.724-1.313l2-1.104zM5.403 4.287a.75.75 0 01-.295 1.02l-.805.443.805.444a.75.75 0 11-.724 1.314L3.5 7.02v.73a.75.75 0 01-1.5 0v-2a.75.75 0 01.388-.657l1.996-1.1a.75.75 0 011.019.294zm9.194 0a.75.75 0 011.02-.295l1.995 1.101A.75.75 0 0118 5.75v2a.75.75 0 11-1.5 0v-.73l-.884.488a.75.75 0 01-.724-1.314l.806-.444-.806-.444a.75.75 0 01-.295-1.02v.001zM7.343 8.284a.75.75 0 011.02-.294L10 8.893l1.638-.903a.75.75 0 11.724 1.313l-1.612.89v1.557a.75.75 0 11-1.5 0v-1.557l-1.612-.89a.75.75 0 01-.295-1.019zM2.75 11.5a.75.75 0 01.75.75v1.557l1.608.887a.75.75 0 01-.724 1.314l-1.996-1.1A.75.75 0 012 14.25v-2a.75.75 0 01.75-.75zm14.5 0a.75.75 0 01.75.75v2a.75.75 0 01-.388.657l-1.996 1.1a.748.748 0 01-1.038-.284.748.748 0 01.314-1.029l1.608-.887V12.25a.75.75 0 01.75-.75zm-7.25 4a.75.75 0 01.75.75v.73l.888-.49a.75.75 0 01.724 1.313l-2 1.104a.75.75 0 01-.724 0l-2-1.104a.749.749 0 01.145-1.39.753.753 0 01.579.077l.888.49v-.73a.75.75 0 01.75-.75z"
    />
  </svg>
);

// --- Feature Data (Consolidated) ---

const allFeatures: MainFeature[] = [
  {
    id: 1,
    title: "Gauge Text",
    MainIcon: TextMainIcon,
    subFeatures: [
      { id: 101, name: "Document Processing", Icon: FileIcon },
      { id: 102, name: "Natural LanGauge Processing", Icon: CheckMarkIcon },
      { id: 103, name: "Transcription", Icon: PenIcon },
      { id: 104, name: "Content & LanGauge", Icon: GlobeIcon },
    ],
  },
  {
    id: 2,
    title: "Gauge Image",
    MainIcon: ImageMainIcon,
    subFeatures: [
      { id: 201, name: "Electro Optical", Icon: EOIcon },
      { id: 202, name: "Infrared", Icon: IRIcon },
      { id: 203, name: "Transcription", Icon: RadarIcon },
    ],
  },
  {
    id: 3,
    title: "Gauge Video",
    MainIcon: VideoMainIcon,
    subFeatures: [
      { id: 301, name: "Full Motion Video", Icon: VideoIcon },
      { id: 302, name: "Natural LanGauge Processing", Icon: AudioIcon },
    ],
  },
  {
    id: 4,
    title: "Gauge 3D Sensor Fusion",
    MainIcon: SensorFusionMainIcon,
    subFeatures: [{ id: 401, name: "LiDAR", Icon: LiDARIcon }],
  },
];

// --- Sub-Feature Component ---

const SubFeatureItem: React.FC<SubFeature> = ({ name, Icon }) => (
  <div className="flex items-center space-x-2 text-sm text-gray-300">
    <div className="w-5 h-5 flex-shrink-0">
      <Icon />
    </div>
    <div className="truncate">{name}</div>
  </div>
);

// --- Main Feature Card Component ---

// --- Corrected Main Feature Card Component (Aligned Left) ---

const FeatureCard: React.FC<MainFeature> = ({
  title,
  MainIcon,
  subFeatures,
}) => (
  // Card with dark theme styles added back for visibility
  <div className="flex flex-col space-y-4 p-6 rounded-xl">
    {/* Main Icon and Title Block (Vertical Stack) */}
    {/* CHANGE 1: Use 'self-start' and ensure inner children are not forced center */}
    <div className="flex flex-col space-y-4 self-start w-full">
      {/* ICON CONTAINER: Removed 'mx-auto' and added 'self-start' or 'mx-0' (not strictly needed, but ensures no unwanted centering) */}
      <figure className="relative flex items-center justify-center rounded-lg select-none w-11 h-11 flex-shrink-0 bg-white/[0.09] border border-white/10">
        <div className="relative w-6 h-6 flex items-center justify-center">
          <MainIcon />
        </div>
      </figure>

      {/* TITLE: CHANGE 2: Change 'text-center' to 'text-left' */}
      <h3 className="text-2xl mb-6 font-sans text-white text-left">{title}</h3>
    </div>

    {/* --- Separator for visual hierarchy --- */}
    {/* <div className="w-full h-px bg-white/10" /> */}

    {/* Sub-Features Grid */}
    <div className="grid grid-cols-1 gap-y-3 pt-2">
      {subFeatures.map((sub) => (
        <SubFeatureItem key={sub.id} {...sub} />
      ))}
    </div>
  </div>
);

// The rest of the file remains unchanged.
// (Remember to re-include the dark theme styles 'bg-white/5 border border-white/10' if you remove the centering change from the previous fix)

// --- Main Component ---

const SupportedAnnotationTypes: React.FC = () => {
  return (
    <section className="py-18 lg:py-20 bg-transparent relative text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* === HEADER SECTION === */}
        <div className="flex flex-col max-w-3xl mx-auto items-center justify-center text-center mb-10 md:mb-20 md:mt-12 relative z-10">
          <div className="text-xs leading-6 tracking-[1px] mb-5 uppercase text-gray-400">
            <span>DATA INPUTS</span>
          </div>
          <h2 className="leading-snug lg:leading-[1.25] text-3xl md:text-[2.75rem] lg:text-5xl [text-wrap:balance]">
            Supported Annotation Types
          </h2>
        </div>

        {/* === FEATURE GRID === */}
        {/* Responsive grid for the feature cards: 1 column on mobile, 2 on tablet, 3/4 on desktop/large */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {allFeatures.map((feature) => (
            <FeatureCard key={feature.id} {...feature} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SupportedAnnotationTypes;
