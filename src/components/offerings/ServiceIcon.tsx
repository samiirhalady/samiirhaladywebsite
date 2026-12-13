import {
  Bot,
  Compass,
  GraduationCap,
  Handshake,
  Layers,
  MonitorSmartphone,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface ServiceVisualMeta {
  icon: LucideIcon;
  stage: string;
  shortHook: string;
  pills: [string, string];
  tone: "navy" | "gold";
}

const SERVICE_META_MAP: Record<string, ServiceVisualMeta> = {
  "gps-for-growth": {
    icon: Compass,
    stage: "Step 1: Clarify",
    shortHook:
      "Define your one central message, website plan, and 3 months of social copy in one clear roadmap.",
    pills: ["One-Time Roadmap", "3-Month Copy Included"],
    tone: "navy",
  },
  websites: {
    icon: MonitorSmartphone,
    stage: "Step 2: Build",
    shortHook:
      "Fast websites built to convert visitors into inquiries, wired with WhatsApp, TidyCal, and an easy editor.",
    pills: ["Lead-Ready Website", "Easy Updates"],
    tone: "gold",
  },
  "ai-agents-automations": {
    icon: Bot,
    stage: "Step 3: Multiply",
    shortHook:
      "Practical AI helpers and background workflows that save hours of repetitive work every week.",
    pills: ["24x7 Follow-Ups", "Hours Saved Weekly"],
    tone: "navy",
  },
  "custom-ai-builds": {
    icon: Layers,
    stage: "Step 2: Build",
    shortHook:
      "Custom web apps, interactive self-check tools, and online software built faster with AI.",
    pills: ["5 Real Shipped Apps", "Full Code Ownership"],
    tone: "gold",
  },
  "ai-training": {
    icon: GraduationCap,
    stage: "Step 3: Multiply",
    shortHook:
      "Hands-on, jargon-free AI workshops customized around your team's real daily tasks.",
    pills: ["Zero Coding Needed", "Use Next Morning"],
    tone: "navy",
  },
  consulting: {
    icon: Handshake,
    stage: "Step 3: Multiply",
    shortHook:
      "Direct 1-on-1 guidance or ongoing monthly partnership backed by 29+ years of experience.",
    pills: ["Free 30-Min Call", "Paid 1-on-1 or Monthly"],
    tone: "gold",
  },
};

const DEFAULT_META: ServiceVisualMeta = {
  icon: Compass,
  stage: "Marketing & AI",
  shortHook:
    "Unified communication strategy and practical AI systems tailored to your business stage.",
  pills: ["Strategy First", "Built to Scale"],
  tone: "navy",
};

/** Return visual icon, stage label, short hook, and pills for a service slug. */
export function getServiceMeta(slug: string): ServiceVisualMeta {
  return SERVICE_META_MAP[slug] ?? DEFAULT_META;
}

interface ServiceIconBadgeProps {
  slug: string;
  size?: "md" | "lg";
  interactiveHover?: boolean;
  className?: string;
}

/** Signature icon badge shared across homepage Offering cards and landing page heroes. */
export function ServiceIconBadge({
  slug,
  size = "md",
  interactiveHover = false,
  className,
}: ServiceIconBadgeProps) {
  const meta = getServiceMeta(slug);
  const Icon = meta.icon;
  const isNavy = meta.tone === "navy";

  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-xl border transition-all duration-200 shrink-0",
        size === "lg" ? "h-14 w-14" : "h-12 w-12",
        isNavy
          ? "bg-navy-50 text-navy border-navy-200"
          : "bg-gold-50 text-gold-700 border-gold-200",
        interactiveHover &&
          (isNavy
            ? "group-hover:bg-navy group-hover:text-white group-hover:border-navy group-hover:scale-105"
            : "group-hover:bg-gold group-hover:text-white group-hover:border-gold group-hover:scale-105"),
        className
      )}
    >
      <Icon className={size === "lg" ? "h-7 w-7" : "h-6 w-6"} />
    </div>
  );
}
