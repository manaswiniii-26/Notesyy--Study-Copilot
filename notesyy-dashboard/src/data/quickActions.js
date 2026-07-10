import { Library, RotateCcw, FileSearch } from "lucide-react";

export const quickActions = [
  {
    id: "library",
    title: "Library",
    subtitle: "Every document, organized",
    icon: Library,
    path: "/library",
  },
  {
    id: "revision",
    title: "Revision",
    subtitle: "Pick up where you left off",
    icon: RotateCcw,
    path: "/revision",
  },
  {
    id: "pyq-analysis",
    title: "PYQ Analysis",
    subtitle: "Learn from previous papers",
    icon: FileSearch,
    path: null,
  },
];
