import caseWebsite from "@/assets/case-website.jpg";
import caseWhatsapp from "@/assets/case-whatsapp.jpg";
import caseFullstack from "@/assets/case-fullstack.jpg";
import caseAi from "@/assets/case-ai.jpg";

export interface Project {
  id: string;
  title: string;
  category: string;
  tags: string[];
  year: string;
  client: string;
  description: string;
  coverImage: string;
  images: string[];
}

export const projects: Project[] = [
  {
    id: "atlas-commerce",
    title: "Atlas Commerce",
    category: "Website",
    tags: ["WEBSITE", "E-COMMERCE"],
    year: "2025",
    client: "Atlas & Co.",
    description:
      "A high-conversion storefront for a Chennai-based homeware brand. Custom design system, headless CMS, and a checkout flow tuned to sub-2-second LCP across India.",
    coverImage: caseWebsite,
    images: [caseWebsite],
  },
  {
    id: "leadloop-whatsapp",
    title: "LeadLoop",
    category: "WhatsApp Automation",
    tags: ["WHATSAPP", "AUTOMATION"],
    year: "2025",
    client: "Northstar Realty",
    description:
      "End-to-end WhatsApp Business API automation that qualifies real-estate leads, books site visits, and hands warm prospects to sales — cutting response time from hours to seconds.",
    coverImage: caseWhatsapp,
    images: [caseWhatsapp],
  },
  {
    id: "ledger-platform",
    title: "Ledger Platform",
    category: "Full-Stack App",
    tags: ["FULL-STACK", "SAAS"],
    year: "2025",
    client: "Ledger Finance",
    description:
      "A multi-tenant finance dashboard built end-to-end: React + TypeScript front-end, Postgres data layer, role-based access, and realtime reconciliation for ops teams.",
    coverImage: caseFullstack,
    images: [caseFullstack],
  },
  {
    id: "muse-ai-assistant",
    title: "Muse Assistant",
    category: "AI Integration",
    tags: ["AI", "INTEGRATION"],
    year: "2025",
    client: "Studio Muse",
    description:
      "A retrieval-augmented AI assistant embedded in a creative studio's workflow — surfacing brand assets, drafting copy, and shipping decks 4× faster than the manual process.",
    coverImage: caseAi,
    images: [caseAi],
  },
  {
    id: "harbor-marketing-site",
    title: "Harbor",
    category: "Website",
    tags: ["WEBSITE", "BRAND"],
    year: "2024",
    client: "Harbor Logistics",
    description:
      "A bold marketing site for a B2B logistics platform. Editorial typography, custom motion, and a CMS the marketing team actually enjoys using.",
    coverImage: caseWebsite,
    images: [caseWebsite],
  },
  {
    id: "clinic-bot",
    title: "Clinic Bot",
    category: "WhatsApp Automation",
    tags: ["WHATSAPP", "HEALTHCARE"],
    year: "2024",
    client: "Apex Clinics",
    description:
      "WhatsApp appointment booking, reminders, and post-visit follow-ups for a multi-location clinic group. Reduced no-shows by 38% in the first quarter.",
    coverImage: caseWhatsapp,
    images: [caseWhatsapp],
  },
  {
    id: "fleetops",
    title: "FleetOps",
    category: "Full-Stack App",
    tags: ["FULL-STACK", "OPS"],
    year: "2024",
    client: "Rapid Freight",
    description:
      "Internal operations app for a fleet operator — live vehicle tracking, dispatch, driver payouts, and BI dashboards in one cohesive product.",
    coverImage: caseFullstack,
    images: [caseFullstack],
  },
  {
    id: "scout-ai",
    title: "Scout AI",
    category: "AI Integration",
    tags: ["AI", "AUTOMATION"],
    year: "2024",
    client: "Scout Recruiting",
    description:
      "An AI-powered candidate screening pipeline integrated with the client's existing ATS — parsing CVs, scoring fit, and drafting interview prompts on demand.",
    coverImage: caseAi,
    images: [caseAi],
  },
];
