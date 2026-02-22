import { useState } from "react";
import { motion } from "framer-motion";
import { BarChart3, GitBranch, Layers, Eye } from "lucide-react";
import { SortingVisualizer } from "@/components/visualizer/SortingVisualizer";
import { RecursionVisualizer } from "@/components/visualizer/RecursionVisualizer";
import { DataStructureVisualizer } from "@/components/visualizer/DataStructureVisualizer";

type Tab = "sorting" | "recursion" | "data-structures";

const tabs: { id: Tab; label: string; icon: typeof BarChart3; description: string }[] = [
  { id: "sorting", label: "Sorting", icon: BarChart3, description: "Visualize sorting algorithms step-by-step" },
  { id: "recursion", label: "Recursion", icon: GitBranch, description: "Watch recursion trees unfold in real time" },
  { id: "data-structures", label: "Data Structures", icon: Layers, description: "Interact with stacks, queues, and linked lists" },
];

export default function Visualizer() {
  const [activeTab, setActiveTab] = useState<Tab>("sorting");

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 dot-pattern pointer-events-none opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-accent/20 flex items-center justify-center">
              <Eye className="w-5 h-5 text-accent" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Code Visualizer</h1>
              <p className="text-sm text-muted-foreground">
                Watch algorithms and data structures come to life
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tab Selector */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="flex gap-2 mb-8"
        >
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                activeTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                  : "glass-button text-muted-foreground hover:text-foreground"
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </motion.div>

        {/* Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "sorting" && <SortingVisualizer />}
          {activeTab === "recursion" && <RecursionVisualizer />}
          {activeTab === "data-structures" && <DataStructureVisualizer />}
        </motion.div>
      </div>
    </div>
  );
}
