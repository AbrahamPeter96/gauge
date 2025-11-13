"use client"; // <-- This makes it a Client Component

import React, { useState } from "react";
import Link from "next/link";
import { ChevronDown, Search } from "lucide-react";

// --- 1. Define the type for a Research Paper ---
type ResearchPaper = {
  id: string;
  title: string;
  date: string;
  categories: string[];
  imageUrl: string;
  href: string;
};

// --- 2. Define the static data for the papers ---
const researchPapers: ResearchPaper[] = [
  {
    id: "1",
    title: "Chasing the Tail: Effective Rubric-based Reward Modeling for Large LanGauge Model Post-Training",
    date: "September 25, 2025",
    categories: ["Post-Training", "Science of Data"],
    imageUrl: "d6ae4f70386bae4206a6e3d63fd30f62.png",
    href: "/research/rubric_reward_modeling",
  },
  {
    id: "2",
    title: "SWE-Bench Pro: Can AI Agents Solve Long-Horizon Software Engineering Tasks?",
    date: "September 20, 2025",
    categories: ["Agents", "Safety, Evaluation and Alignment"],
    imageUrl: "58f7c7a0342e1d09ac5ba9161b2dd7dd.png",
    href: "/research/swe_bench_pro",
  },
  {
    id: "3",
    title: "TutorBench: A Benchmark To Assess Tutoring Capabilities Of Large LanGauge Models",
    date: "September 11, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "11198e37543cddb06ec276cfb3d1c1db.png",
    href: "/research/tutorbench",
  },
  {
    id: "4",
    title: "Reliable Weak-to-Strong Monitoring of LLM Agents",
    date: "August 26, 2025",
    categories: ["Safety, Evaluation and Alignment", "Oversight"],
    imageUrl: "2cf195f0bf6ce3888dc86b4c05b5154e.png",
    href: "/research/mrt",
  },
  {
    id: "5",
    title: "Search-Time Data Contamination",
    date: "August 13, 2025",
    categories: ["Safety, Evaluation and Alignment", "Oversight"],
    imageUrl: "25d16c9e1c66f68e677fb4d85230d9d3.png",
    href: "/research/stc",
  },
  {
    id: "6",
    title: "MultiNRC: A Challenging and Native Multilingual Reasoning Evaluation Benchmark for LLMs",
    date: "July 24, 2025",
    categories: ["Reasoning", "Safety, Evaluation and Alignment"],
    imageUrl: "b645194d28011f948a624e13dded63bb.png",
    href: "/research/multinrc",
  },
  {
    id: "7",
    title: "Rubrics as Rewards: Reinforcement Learning Beyond Verifiable Domains",
    date: "July 23, 2025",
    categories: ["Science of Data", "Post-Training"],
    imageUrl: "ff7aaf9aade7fe454a43c58ee6f950cc.png",
    href: "/research/rubrics_as_rewards",
  },
  {
    id: "8",
    title: "WebGuard: Building a Generalizable Guardrail for Web Agents",
    date: "July 21, 2025",
    categories: ["Agents", "Safety, Evaluation and Alignment"],
    imageUrl: "d11a463ddfe6a78db9691e50d5a0438e.png",
    href: "/research/webguard",
  },
  {
    id: "9",
    title: "Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety",
    date: "July 16, 2025",
    categories: ["Reasoning", "Oversight", "Safety, Evaluation and Alignment"],
    imageUrl: "09930884766644f3ded940c6a32a79b6.png",
    href: "/research/cotm",
  },
  {
    id: "10",
    title: "Teaching Models to Verbalize Reward Hacking in Chain-of-Thought Reasoning",
    date: "June 28, 2025",
    categories: ["Post-Training", "Reasoning"],
    imageUrl: "59f2aa3d6a576b59e7a8db86e8d3b12f.png",
    href: "/research/verbalize_cot_reasoning",
  },
  {
    id: "11",
    title: "FORTRESS: Frontier Risk Evaluation for National Security and Public Safety",
    date: "June 18, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "d0be3da4a4d3d6835d01b62b3cc7a318.png",
    href: "/research/fortress",
  },
  {
    id: "12",
    title: "Adaptive Guidance Accelerates Reinforcement Learning of Reasoning Models",
    date: "June 16, 2025",
    categories: ["Reasoning"],
    imageUrl: "62504a0fd5e733c8bd172a6297418a11.png",
    href: "/research/guide",
  },
  {
    id: "13",
    title: "Agent-RLVR: Training Software Engineering Agents via Guidance and Environment Rewards",
    date: "June 13, 2025",
    categories: ["Agents", "Post-Training", "Reasoning"],
    imageUrl: "1642ade9c9b2c38f0c077ee1b14802fd.png",
    href: "/research/agent_rlvr",
  },
  {
    id: "14",
    title: "A Red Teaming Roadmap Towards System-Level Safety",
    date: "June 5, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "8828b32a8f2ae5d3832a9a8762a5ce07.png",
    href: "/research/red_teaming_roadmap",
  },
  {
    id: "15",
    title: "Assessing Robustness to Spurious Correlations in Post-Training LanGauge Models",
    date: "May 9, 2025",
    categories: ["Post-Training", "Science of Data"],
    imageUrl: "6a0b5e6007e88376d31a46c376fce3af.png",
    href: "/research/robustness_spurious_correlations",
  },
  {
    id: "16",
    title:
      "Relevance Isn't All You Need: Scaling RAG Systems With Inference-Time Compute Via Multi-Criteria Reranking",
    date: "March 14, 2025",
    categories: ["Reasoning"],
    imageUrl: "e68f232ba0caadd2217975514940cab6.png",
    href: "/research/rerank_beyond_relevance",
  },
  {
    id: "17",
    title: "Critical Foreign Policy Decisions (CFPD)-Benchmark: Measuring Diplomatic Preferences in Large LanGauge Models",
    date: "March 8, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "68173c17e87d71dbda88d478c83f0c3f.png",
    href: "/research/cfpd",
  },
  {
    id: "18",
    title: "The MASK Benchmark: Disentangling Honesty From Accuracy in AI Systems",
    date: "March 5, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "fd37f236034f16fa143bbf811aa64a2f.png",
    href: "/research/mask",
  },
  {
    id: "19",
    title: "ENIGMAEVAL: A Benchmark of Long Multimodal Reasoning Challenges",
    date: "February 13, 2025",
    categories: ["Reasoning", "Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/d140b67af5a11188406d664de35bace8.png",
    href: "/research/enigma_eval",
  },
  {
    id: "20",
    title: "J2: Jailbreaking to Jailbreak",
    date: "February 11, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/8edbdfdf5a4a776f5c645dd4d5c4c48f.png",
    href: "/research/j2",
  },
  {
    id: "21",
    title: "ProjectTest: A Project-level LLM Unit Test Generation Benchmark and Impact of Error Fixing Mechanisms",
    date: "February 11, 2025",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/876982e53375a246699582d1c6d4798a.png",
    href: "/research/projecttest",
  },
  {
    id: "22",
    title: "MultiChallenge: A Realistic Multi-Turn Conversation Evaluation Benchmark Challenging to Frontier LLMs",
    date: "January 29, 2025",
    categories: ["Safety, Evaluation and Alignment", "Reasoning"],
    imageUrl: "https://site-assets.plasmic.app/7bec3f9e263fffa2a5c359501961b9f4.png",
    href: "/research/multichallenge",
  },
  {
    id: "23",
    title: "Humanity's Last Exam",
    date: "January 24, 2025",
    categories: ["Safety, Evaluation and Alignment", "Reasoning"],
    imageUrl: "https://site-assets.plasmic.app/a9e18d79813c82acf0618af8cf462a7f.png",
    href: "/research/humanitys-last-exam",
  },
  {
    id: "24",
    title: "ToolComp: A Multi-Tool Reasoning & Process Supervision Benchmark",
    date: "January 3, 2025",
    categories: ["Safety, Evaluation and Alignment", "Reasoning", "Oversight"],
    imageUrl: "https://site-assets.plasmic.app/387de8f7a417be9c5a4c60465ccf10b2.png",
    href: "/research/toolcomp-a-multi-tool-reasoning-and-process-supervision-benchmark",
  },
  {
    id: "25",
    title: "Refusal-Trained LLMs Are Easily Jailbroken As Browser Agents",
    date: "October 12, 2024",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/43bb7aa58b4f36f25746b98e23c2349d.png",
    href: "/research/browser-art",
  },
  {
    id: "26",
    title: "Balancing Cost and Effectiveness of Synthetic Data Generation Strategies for LLMs",
    date: "September 30, 2024",
    categories: ["Post-Training", "Science of Data"],
    imageUrl: "https://site-assets.plasmic.app/7d75e711f2d22eee7c71e828ec65dfbf.png",
    href: "/research/balancing-cost-and-effectiveness-of-synthetic-data-generation-strategies-for-fine-tuning-llms",
  },
  {
    id: "27",
    title: "Revisiting the Superficial Alignment Hypothesis",
    date: "September 28, 2024",
    categories: ["Post-Training"],
    imageUrl: "https://site-assets.plasmic.app/6b84c7e31c5add73a17c2a03599ecb72.png",
    href: "/research/revisiting-the-superficial-alignment-hypothesis",
  },
  {
    id: "28",
    title: "Planning In Natural LanGauge Improves LLM Search For Code Generation",
    date: "September 6, 2024",
    categories: ["Post-Training"],
    imageUrl: "https://site-assets.plasmic.app/173e7eeffe0118ce80b9e0b778b08038.png",
    href: "/research/planning-natural-lanScale-llm-search-code-generation",
  },
  {
    id: "29",
    title: "Pre-Training Multimodal Hallucination Detectors with Corrupted Grounding Data",
    date: "August 30, 2024",
    categories: ["Safety, Evaluation and Alignment", "Multimodal", "Science of Data"],
    imageUrl: "https://site-assets.plasmic.app/7d58818706e3d96e876f68fe13e761eb.png",
    href: "/research/pre-training-multimodal-hallucination-detectors-with-corrupted-grounding-data",
  },
  {
    id: "30",
    title: "LLM Defenses Are Not Robust to Multi-Turn Human Jailbreaks Yet",
    date: "August 28, 2024",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/3b951ed224282181136c8b0c2dc8f6de.png",
    href: "/research/mhj",
  },
  {
    id: "31",
    title: "Learning Goal-Conditioned Representations for LanGauge Reward Models",
    date: "July 19, 2024",
    categories: ["Post-Training"],
    imageUrl: "https://site-assets.plasmic.app/674cbd33b64b5ad0176eb9ac565423d9.png",
    href: "/research/learning-goalconditioned-representations-large-rewards-models",
  },
  {
    id: "32",
    title: "A Careful Examination of Large LanGauge Model Performance on Grade School Arithmetic",
    date: "May 2, 2024",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/fe5858ae97f9cd9d94b6f668ac991d14.png",
    href: "/research/llm-performance-grade-school-arithmetic",
  },
  {
    id: "33",
    title: "The WMDP Benchmark: Measuring and Reducing Malicious Use With Unlearning",
    date: "March 6, 2024",
    categories: ["Safety, Evaluation and Alignment", "Post-Training"],
    imageUrl: "https://site-assets.plasmic.app/97d1246e9778c43774a69421f3a0d746.png",
    href: "/research/the-wmdp-benchmark-measuring-and-reducing-malicious-use-with-unlearning",
  },
  {
    id: "34",
    title: "Out-of-Distribution Detection & Applications With Ablated Learned Temperature Energy",
    date: "January 23, 2024",
    categories: ["Computer Vision"],
    imageUrl: "https://site-assets.plasmic.app/30837a74b9fb5d2ca0f776665ef97e60.png",
    href: "/research/out-of-distribution-detection-&-applications-with-ablated-learned-temperature-energy",
  },
  {
    id: "35",
    title: "A Baseline Analysis of Reward Models’ Ability To Accurately Analyze Foundation Models Under Distribution Shift",
    date: "November 22, 2023",
    categories: ["Post-Training"],
    imageUrl: "https://site-assets.plasmic.app/68173c17e87d71dbda88d478c83f0c3f.png",
    href: "/research/a-baseline-analysis-of-reward-models-ability-to-accurately-analyze-foundation-models-under-distribution-shift",
  },
  {
    id: "36",
    title: "A Holistic Approach For Test And Evaluation Of Large LanGauge Models",
    date: "October 5, 2023",
    categories: ["Safety, Evaluation and Alignment"],
    imageUrl: "https://site-assets.plasmic.app/464b1821ae5dc812e2a8535f15b2969b.png",
    href: "/research/a-holistic-approach-for-test-and-evaluation-of-large-lanGauge-models",
  }
];

// --- 3. Research Card Component ---
const ResearchCard: React.FC<{ paper: ResearchPaper }> = ({ paper }) => (
  <Link
    className="border border-[rgba(134,191,242,0.16)] hover:border-[rgba(134,191,242,0.26)] rounded-xl h-full overflow-hidden transition-colors duration-200 ease-out flex flex-col"
    href={paper.href}
  >
    <div className="grid place-items-center py-10 bg-[#111] rounded-b-xl">
      <img
        alt={paper.title}
        loading="lazy"
        width="140"
        height="140"
        decoding="async"
        style={{ color: "transparent" }}
        src={`https://site-assets.plasmic.app/${paper.imageUrl}`}
      />
    </div>
    <div className="px-6 py-8 flex flex-col gap-4 justify-between h-full">
      <div className="flex flex-col gap-4">
        <h3 className="text-2xl line-clamp-3">{paper.title}</h3>
        <p className="text-white text-sm">{paper.date}</p>
        <div className="flex items-center flex-wrap gap-2">
          {paper.categories.map((category) => (
            <p
              key={category}
              className="bg-white/5 py-1 px-3 text-[#9c83ff] rounded-full text-[0.75em]"
            >
              {category}
            </p>
          ))}
        </div>
      </div>
      <p className="text-gray-400 font-semibold text-sm mt-4">Read More</p>
    </div>
  </Link>
);

// --- 4. Research Grid with Pagination ---
const ResearchGrid: React.FC = () => {
  const itemsPerPage = 9;
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(researchPapers.length / itemsPerPage);

  const displayedPapers = researchPapers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="flex flex-col gap-4 mt-20">
      {/* Search & Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-2 container mx-auto">
        <div className="relative">
          <input
            type="text"
            placeholder="Search"
            className="bg-white/[0.02] border border-white/10 rounded-lg placeholder:text-sm placeholder:text-neutral-500 pl-11 pr-4 py-3 text-sm h-11 focus:outline-[#9c83ff] focus:border-transparent focus:ring-0 w-full"
            onChange={(e) => console.log("Search:", e.target.value)}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
        </div>

        <button
          type="button"
          aria-haspopup="menu"
          aria-expanded="false"
          className="flex items-center justify-between py-2.5 w-full h-11 pl-4 pr-2 text-sm border rounded-md bg-white/5 border-white/10 text-neutral-400 focus:!outline-[#9c83ff] focus:!border-transparent focus:!ring-0"
        >
          <span className="line-clamp-1">Select Category</span>
          <ChevronDown className="w-5 h-5 opacity-70" />
        </button>

        <div className="w-full">
          <button
            type="button"
            role="combobox"
            aria-controls="sort-options"
            aria-expanded="false"
            className="rounded-md sm:text-sm bg-white/5 py-2 pl-3 pr-2.5 text-sm text-neutral-400 flex h-11 w-full items-center justify-between border border-white/10 focus:outline-none focus:ring-0 focus:!outline-[#9c83ff] focus:!border-transparent"
          >
            <span style={{ pointerEvents: "none" }}>Sort by Newest</span>
            <ChevronDown className="w-4 h-4 opacity-50" />
          </button>
        </div>
      </div>

      {/* Research Cards */}
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
        {displayedPapers.map((paper) => (
          <ResearchCard key={paper.id} paper={paper} />
        ))}
      </div>

      {/* Pagination */}
      <div className="flex justify-center gap-4 mt-8">
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
          <button
            key={page}
            type="button"
            className={`px-3 py-1 rounded-md border text-[rgba(204,177,255,1)] ${
              page === currentPage
                ? "bg-gray-400/10 border-gray-400/20"
                : "border-transparent"
            }`}
            onClick={() => setCurrentPage(page)}
          >
            {page}
          </button>
        ))}
      </div>
    </div>
  );
};

export default ResearchGrid;
