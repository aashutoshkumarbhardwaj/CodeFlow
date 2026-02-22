import { motion } from "framer-motion";
import { Github, Star, GitFork, Users, FileCode, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

const stats = [
  { label: "Stars", value: "2.4k", icon: Star },
  { label: "Forks", value: "340", icon: GitFork },
  { label: "Contributors", value: "45", icon: Users },
];

const roadmap = [
  { title: "Rust Support", status: "In Progress", color: "bg-warning" },
  { title: "Collaborative Editing", status: "Planned", color: "bg-muted" },
  { title: "Custom Themes", status: "Planned", color: "bg-muted" },
  { title: "AI Code Completion", status: "Research", color: "bg-primary/50" },
];

export default function OpenSource() {
  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />

      <div className="relative pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary font-medium mb-6">
              <Github className="w-4 h-4" />
              Open Source
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Built in the <span className="text-gradient">Open</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
              CodeFlow is fully open source under the MIT license. 
              View the code, contribute features, or self-host your own instance.
            </p>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 glow-button px-8 py-4 rounded-2xl text-primary-foreground font-semibold"
            >
              <Github className="w-5 h-5" />
              View on GitHub
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid grid-cols-3 gap-4 mb-16"
          >
            {stats.map((stat) => (
              <GlassCard key={stat.label} className="p-6 text-center">
                <stat.icon className="w-6 h-6 text-primary mx-auto mb-2" />
                <div className="text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </GlassCard>
            ))}
          </motion.div>

          {/* Contribution Guide & Roadmap */}
          <div className="grid md:grid-cols-2 gap-8">
            {/* Contribution */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <GlassCard className="p-8 h-full">
                <FileCode className="w-8 h-8 text-primary mb-4" />
                <h2 className="text-2xl font-semibold mb-4">Contribute</h2>
                <div className="space-y-4 text-muted-foreground">
                  <p>We welcome contributions of all kinds:</p>
                  <ul className="space-y-2">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Bug fixes and improvements
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      New language support
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Documentation updates
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                      Security audits
                    </li>
                  </ul>
                </div>
              </GlassCard>
            </motion.div>

            {/* Roadmap */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              <GlassCard className="p-8 h-full">
                <Star className="w-8 h-8 text-primary mb-4" />
                <h2 className="text-2xl font-semibold mb-4">Roadmap</h2>
                <div className="space-y-4">
                  {roadmap.map((item) => (
                    <div key={item.title} className="flex items-center justify-between">
                      <span>{item.title}</span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${item.color} text-foreground`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* License */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <GlassCard className="p-8 inline-block">
              <p className="text-muted-foreground mb-2">Released under the</p>
              <p className="text-2xl font-bold text-gradient">MIT License</p>
              <p className="text-sm text-muted-foreground mt-2">
                Free to use, modify, and distribute
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
