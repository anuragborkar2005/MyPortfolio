import { Project, SkillCategory, Credential } from "@/types"

export const portfolioProjects: Project[] = [
  {
    id: "linux-fleet-management",
    title: "Linux Fleet Management Dashboard",
    subtitle: "UX Case Study: Admin Dashboard & Control Center",
    description:
      "Designed and engineered an intuitive remote-monitoring dashboard for system administrators, simplifying complex fleet status monitoring and device control.",
    tags: [
      "UX/UI DESIGN",
      "DASHBOARD",
      "PROMETHEUS",
      "GRAFANA",
      "REACT",
      "C++",
    ],
    image: "/linux-fleet-management.jpg",
    badge: {
      type: "version",
      value: "v1.0",
    },
    caseStudy: {
      overview:
        "Built a Linux Fleet Management platform consisting of a lightweight monitoring agent and a centralized manager. The agent collects system health metrics (CPU, RAM, disk, and network) and exposes them for Prometheus scraping, which are then rendered in an elegant, customized Grafana dashboard. System administrators can manage device registrations and execute remote administrative scripts securely.",

      architecture:
        "Designed a clean, dark-themed admin layout focused on data hierarchy. To reduce cognitive overload, status indicators are color-coded based on severity, and high-frequency metrics are grouped in digestible card layouts. A collapsible terminal panel allows command execution directly from the web interface, featuring a two-step verification UI to prevent catastrophic command accidents.",

      challenges: [
        "Designing a dense information dashboard without causing cognitive fatigue for administrators.",
        "Creating a safe and intuitive remote command execution UI with two-step validation.",
        "Structuring real-time latency visualizations to highlight system bottlenecks instantly.",
        "Ensuring mobile responsiveness for critical server alerts and status reports.",
      ],

      metrics: [
        { label: "Contribution", value: "Solo Design & Development" },
        { label: "Timeline", value: "4 Weeks" },
        { label: "Target Users", value: "Systems Administrators" },
        { label: "Key Focus", value: "Data Density & Control Flow" },
      ],

      codeSnippet: `#include "agent/agent.hpp"
#include "routes/routes.hpp"
#include <crow.h>
#include <iostream>

int main() {
    crow::SimpleApp app;
    Agent agent;

    int port = agent.get_port();
    std::cout << "[Main] Starting agent on port "
              << port << std::endl;

    agent.start_registration_and_heartbeat();

    register_routes(app, agent);
    app.port(port).multithreaded().run();
}`,

      codeLanguage: "cpp",
    },
    githubUrl: "https://github.com/anuragborkar2005/fleet-manager",
  },

  {
    id: "turfbuddies",
    title: "TurfBuddies: A Turf Booking Platform",
    subtitle: "UX Case Study: Sports Turf Scheduling & Payment",
    description:
      "A seamless slot discovery and sports turf booking platform designed to minimize scheduling friction and optimize mobile checkout flows.",

    tags: ["MOBILE DESIGN", "CHECKOUT UX", "NEXT.JS", "FIREBASE", "RAZORPAY"],

    image: "/logo.webp",

    badge: {
      type: "status",
      value: "LIVE",
    },

    caseStudy: {
      overview:
        "Developed a sports turf booking platform that allows local sports enthusiasts to discover available playing grounds near them, reserve slots in real-time, and pay securely online. The project focuses on streamlining the checkout flow from discovery to booking confirmation.",

      architecture:
        "Designed using a mobile-first philosophy, prioritizing quick scheduling. The checkout flow was optimized to a 3-step wizard (Select Turf → Choose Slot → Secure Payment), which reduced drop-offs. User profiles, booking history, and active session states are managed dynamically to prevent scheduling conflicts.",

      challenges: [
        "Preventing booking slot conflicts during peak hours through real-time occupancy indicators.",
        "Optimizing the Razorpay payment modal integration to prevent users from abandoning their cart.",
        "Designing a clear calendar picker layout optimized for smaller mobile screens.",
        "Establishing user trust via transparent booking terms and immediate SMS/Email confirmations.",
      ],

      metrics: [
        { label: "Contribution", value: "Research & Frontend Integration" },
        { label: "Timeline", value: "6 Weeks" },
        { label: "Target Users", value: "Local Sports Players" },
        { label: "Key Focus", value: "Transactional Friction & Speed" },
      ],

      codeSnippet: `const handleBooking = async () => {
  const bookingRef = doc(db, "bookings", bookingId);

  await setDoc(bookingRef, {
    userId,
    turfId,
    slot,
    status: "confirmed",
    createdAt: new Date(),
  });

  toast.success("Booking Confirmed");
};`,

      codeLanguage: "typescript",
    },

    githubUrl: "https://github.com/TurfBuddie11/Turf-Buddie-Web",
    liveUrl: "https://turfbuddie.com",
  },

  {
    id: "treeledger",
    title: "Tree Ledger: Solana Wallet",
    subtitle: "UX Case Study: Web3 HD Wallet & Onboarding",
    description:
      "A security-first cryptocurrency wallet interface designed to make mnemonic key derivation and multi-account management approachable.",

    tags: ["WEB3 DESIGN", "ONBOARDING UX", "SOLANA", "TYPESCRIPT", "REACT"],

    image: "/solana-wallet.jpg",

    badge: {
      type: "type",
      value: "OPEN SOURCE",
    },

    caseStudy: {
      overview:
        "Built a Solana HD Wallet implementing mnemonic-based wallet generation and deterministic account derivation. The wallet design addresses the typical UX challenges of Web3 onboarding by providing progressive disclosures and security warnings.",

      architecture:
        "The user experience emphasizes security and ease of account creation. Users are guided through a seed-phrase backup wizard that forces active engagement. The account dashboard features a clean card layout for switching between derived accounts, displaying balances, and viewing transaction statuses (pending, completed, failed) with high-fidelity visual feedback.",

      challenges: [
        "Designing a secure, non-intimidating onboarding sequence that teaches users about self-custody.",
        "Creating a clear visual system to manage and label multiple derived Solana accounts.",
        "Presenting long cryptographic keys and transaction hashes in a clean, readable layout.",
        "Integrating Solana Web3.js blockchain latency feedback into a responsive loading state UI.",
      ],

      metrics: [
        { label: "Contribution", value: "Design & Development" },
        { label: "Timeline", value: "3 Weeks" },
        { label: "Target Users", value: "Solana Ecosystem Users" },
        { label: "Key Focus", value: "Trust & Cognitive Friction" },
      ],

      codeSnippet: `import { mnemonicToSeedSync } from "bip39";

const mnemonic =
  "abandon abandon abandon abandon abandon";

const seed = mnemonicToSeedSync(mnemonic);

console.log(seed.toString("hex"));`,

      codeLanguage: "typescript",
    },

    githubUrl: "https://github.com/anuragborkar2005/treeledger",
  },
  {
    id: "fydao",
    title: "FYDAO: Student Capstone DAO",
    subtitle: "UX Case Study: Student Project Funding Portal",
    description:
      "A decentralized platform for final year students to showcase capstone projects, build cross-departmental collaboration, and secure micro-grants.",
    tags: ["DAO INTERFACE", "UX DESIGN", "SOLANA", "NEXT.JS", "FIRESTORE"],
    image: "/fydao.jpg",
    badge: {
      type: "status",
      value: "LIVE",
    },
    caseStudy: {
      overview:
        "FYDAO is a decentralized autonomous organization platform designed for final year engineering students to showcase their capstone work, collaborate with other disciplines (e.g. IT working with Mechanical), and apply for student-led micro-grants through community-driven proposal voting.",
      architecture:
        "The platform features a clean, warm editorial card layout to showcase projects. The core UX challenge was to simplify complex DAO governance and voting mechanisms (like gas fees, proposal status, and quadratic voting) into an intuitive list-and-vote interface that looks like a modern university forum.",
      challenges: [
        "Translating complex blockchain voting and proposal states into simple student-friendly notifications.",
        "Designing a streamlined, multi-step capstone project proposal form that supports rich media embeds.",
        "Developing an easy-to-use wallet connection overlay for users unfamiliar with Web3.",
        "Ensuring smooth mobile navigation for viewing project pitches and casting votes on the go.",
      ],
      metrics: [
        { label: "Contribution", value: "Lead Design & Implementation" },
        { label: "Timeline", value: "8 Weeks" },
        { label: "Target Users", value: "Final Year Students & Faculty" },
        {
          label: "Key Focus",
          value: "Governance Simplification & Collaboration",
        },
      ],
      codeSnippet: `const castVote = async (proposalId: string, support: boolean) => {
  const proposalRef = doc(db, "proposals", proposalId);
  const voteWeight = await getStudentVotingPower(userId);

  await runTransaction(db, async (transaction) => {
    const proposalDoc = await transaction.get(proposalRef);
    if (!proposalDoc.exists()) throw "Proposal does not exist!";

    const newVotes = (proposalDoc.data().votes || 0) + voteWeight;
    transaction.update(proposalRef, {
      votes: newVotes,
      lastVotedAt: serverTimestamp(),
    });
  });

  toast.success("Vote cast successfully using Solana keypair authentication!");
};`,
      codeLanguage: "typescript",
    },
    githubUrl: "https://github.com/anuragborkar2005/FYDAO",
    liveUrl: "https://fydao.vercel.app/",
  },
]

export const skillCategories: SkillCategory[] = [
  {
    id: "design",
    title: "UI/UX & Design Tools",
    iconName: "Layers",
    skills: [
      "Figma",
      "Adobe XD",
      "Wireframing",
      "Prototyping",
      "User Research",
      "Design Systems",
    ],
  },

  {
    id: "frontend",
    title: "Frontend Development",
    iconName: "Terminal",
    skills: [
      "React",
      "Next.js",
      "Tailwind CSS",
      "Redux",
      "TypeScript",
      "HTML5 & CSS3",
    ],
  },

  {
    id: "backend",
    title: "Backend Development",
    iconName: "Dns",
    skills: ["Node.js", "Express.js", "REST APIs", "Firebase", "CROW C++"],
  },

  {
    id: "databases",
    title: "Databases & Storage",
    iconName: "Database",
    skills: ["SQL", "MongoDB", "Redis", "Firestore"],
  },

  {
    id: "systems",
    title: "Systems & DevOps",
    iconName: "Cloud",
    skills: ["Linux", "Docker", "Prometheus", "Grafana", "Git"],
  },

  {
    id: "blockchain",
    title: "Web3 & Blockchain",
    iconName: "Hub",
    skills: [
      "Solana",
      "Web3.js",
      "Wallet Development",
      "Smart Contracts",
      "Solidity",
      "Ethereum",
    ],
  },
]

export const computerScienceFundamentals: string[] = [
  "User-Centered Design",
  "Data Structures & Algorithms",
  "Operating Systems",
  "Database Management Systems",
  "Computer Networks",
  "Object-Oriented Programming",
  "Generative AI ",
]

export const educationalCredentials: Credential[] = [
  {
    id: "btech-it",
    title: "Bachelor of Technology in Information Technology",
    organization: "Yeshwantrao Chavan College of Engineering (YCCE)",
    period: "2023 - 2027 • CGPA: 8.04/10.0",
    details:
      "Focused on Data Structures, Algorithms, Human-Computer Interaction, Operating Systems, Computer Networks, Database Systems, and Software Engineering.",

    iconName: "school",

    skillsGained: [
      "Human-Computer Interaction",
      "User-Centered Design",
      "Data Structures & Algorithms",
      "Database Design",
      "Software Engineering",
    ],
  },
]
