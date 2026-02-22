import { motion } from "framer-motion";
import { Book, Zap, Shield, Code2, Terminal, Database, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { GlassCard } from "@/components/GlassCard";

const sections = [
  {
    title: "Getting Started",
    icon: Zap,
    items: [
      { title: "Quick Start Guide", description: "Run your first program in under a minute" },
      { title: "Editor Features", description: "Syntax highlighting, autocomplete, and more" },
      { title: "Keyboard Shortcuts", description: "Speed up your workflow with shortcuts" },
    ],
  },
  {
    title: "Languages",
    icon: Code2,
    items: [
      { title: "Python", description: "Data structures, libraries, and best practices" },
      { title: "JavaScript/TypeScript", description: "ES6+, async/await, and modules" },
      { title: "Compiled Languages", description: "Java, C++, Go, and C#" },
    ],
  },
  {
    title: "Databases",
    icon: Database,
    items: [
      { title: "SQL Basics", description: "SELECT, INSERT, UPDATE, DELETE queries" },
      { title: "Schema Design", description: "Tables, relationships, and indexes" },
      { title: "Advanced Queries", description: "JOINs, subqueries, and window functions" },
    ],
  },
  {
    title: "Security",
    icon: Shield,
    items: [
      { title: "Sandboxing", description: "How we isolate code execution" },
      { title: "Rate Limiting", description: "Fair usage and resource limits" },
      { title: "Data Privacy", description: "What we store and don't store" },
    ],
  },
];

export default function Docs() {
  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />

      <div className="relative pt-32 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary font-medium mb-6">
              <Book className="w-4 h-4" />
              Documentation
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Learn <span className="text-gradient">CodeFlow</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to know about using CodeFlow effectively.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            <Link to="/programming/python" className="glass-button px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
              <Terminal className="w-4 h-4" />
              Try Python
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/databases/sqlite" className="glass-button px-6 py-3 rounded-xl flex items-center gap-2 text-sm font-medium">
              <Database className="w-4 h-4" />
              Try SQL
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Documentation Sections */}
          <div className="grid md:grid-cols-2 gap-8">
            {sections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: sectionIndex * 0.1 }}
              >
                <GlassCard className="p-8 h-full">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <section.icon className="w-5 h-5 text-primary" />
                    </div>
                    <h2 className="text-xl font-semibold">{section.title}</h2>
                  </div>
                  <div className="space-y-4">
                    {section.items.map((item) => (
                      <div 
                        key={item.title}
                        className="group p-4 rounded-xl hover:bg-muted/50 transition-colors cursor-pointer"
                      >
                        <h3 className="font-medium group-hover:text-primary transition-colors">
                          {item.title}
                        </h3>
                        <p className="text-sm text-muted-foreground mt-1">
                          {item.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
