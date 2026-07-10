import { BookOpen, Brain, Image, Calculator, Zap, Sparkles } from "lucide-react";

export const studyModes = [
  {
    id: "detailed",
    title: "Detailed Explanation",
    description: "Comprehensive explanation of every concept in the selected unit.",
    icon: BookOpen,
    accent: { bg: "#F0ECFC", text: "#7259C9" },
  },
  {
    id: "easy",
    title: "Easy Explanation",
    description: "Explain the complete unit using simple language, analogies and real-life examples.",
    icon: Brain,
    accent: { bg: "#EAF0FE", text: "#4C6FDE" },
  },
  {
    id: "visual",
    title: "Visual Explanation",
    description: "Generate explanations using diagrams, flowcharts, tables and comparisons whenever possible.",
    icon: Image,
    accent: { bg: "#FCEEF7", text: "#C24E9C" },
  },
  {
    id: "numerical",
    title: "Numerical Explanation",
    description: "Focus on solved numerical problems and step-by-step calculations.",
    icon: Calculator,
    accent: { bg: "#EAFAF4", text: "#2E9E76" },
  },
  {
    id: "quick",
    title: "Quick Overview",
    description: "Five-minute revision covering only important topics.",
    icon: Zap,
    accent: { bg: "#FFF4E5", text: "#C2790E" },
  },
  {
    id: "complete",
    title: "Complete Study Guide",
    description: "Generate the ultimate revision guide containing everything required before exams.",
    icon: Sparkles,
    accent: { bg: "rgba(255,255,255,0.18)", text: "#FFFFFF" },
    featured: true,
  },
];
