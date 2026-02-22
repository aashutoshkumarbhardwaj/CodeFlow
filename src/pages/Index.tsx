import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, Play, Zap, Shield, Globe, Code2 } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

const features = [
  {
    icon: Zap,
    title: "Instant Execution",
    description: "Run code in milliseconds with our optimized execution engine",
  },
  {
    icon: Shield,
    title: "Sandboxed & Secure",
    description: "Every execution runs in isolated containers for maximum security",
  },
  {
    icon: Globe,
    title: "9+ Languages",
    description: "Python, JavaScript, TypeScript, Java, C++, Go, and more",
  },
];

const codeSnippet = `# Hello, CodeFlow! 🚀
def fibonacci(n):
    if n <= 1:
        return n
    return fibonacci(n-1) + fibonacci(n-2)

print([fibonacci(i) for i in range(10)])`;

const languages = [
  { name: "Python", color: "#3776AB" },
  { name: "JavaScript", color: "#F7DF1E" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "Java", color: "#ED8B00" },
  { name: "C++", color: "#00599C" },
  { name: "Go", color: "#00ADD8" },
];

export default function Index() {
  return (
    <div className="min-h-screen overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 dot-pattern pointer-events-none opacity-30" />
      
      {/* Glow Orbs */}
      <div className="fixed top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float" />
      <div className="fixed bottom-1/4 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float" style={{ animationDelay: "-3s" }} />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary font-medium">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  Open Source & Free
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold leading-tight tracking-tight"
              >
                Run Code.
                <br />
                <span className="text-gradient">Instantly.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-xl text-muted-foreground max-w-lg"
              >
                The unified code execution platform. Write, run, and share code in 9+ languages directly in your browser.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="flex flex-wrap gap-4"
              >
                <Link
                  to="/programming/python"
                  className="glow-button px-8 py-4 rounded-2xl text-primary-foreground font-semibold flex items-center gap-3"
                >
                  <Play className="w-5 h-5" />
                  Start Coding
                </Link>
                <Link
                  to="/programming"
                  className="glass-button px-8 py-4 rounded-2xl font-medium flex items-center gap-3"
                >
                  Explore Languages
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>

              {/* Language Pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap gap-2 pt-4"
              >
                {languages.map((lang) => (
                  <span
                    key={lang.name}
                    className="px-3 py-1.5 rounded-lg text-sm font-medium glass-card"
                    style={{ borderColor: `${lang.color}30` }}
                  >
                    <span className="w-2 h-2 rounded-full inline-block mr-2" style={{ backgroundColor: lang.color }} />
                    {lang.name}
                  </span>
                ))}
              </motion.div>
            </div>

            {/* Right Content - Code Preview */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <GlassCard className="p-1" glow>
                {/* Editor Header */}
                <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-2">
                      <div className="w-3 h-3 rounded-full bg-destructive/60" />
                      <div className="w-3 h-3 rounded-full bg-warning/60" />
                      <div className="w-3 h-3 rounded-full bg-success/60" />
                    </div>
                    <span className="text-sm text-muted-foreground font-mono">main.py</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-success" />
                    <span className="text-xs text-muted-foreground">Python 3.11</span>
                  </div>
                </div>

                {/* Code Area */}
                <div className="p-4 font-mono text-sm">
                  <pre className="text-muted-foreground leading-relaxed">
                    <code>
                      {codeSnippet.split('\n').map((line, i) => (
                        <div key={i} className="flex">
                          <span className="w-8 text-muted-foreground/50 select-none">{i + 1}</span>
                          <span className={line.startsWith('#') ? 'text-muted-foreground' : line.startsWith('def') || line.startsWith('print') || line.startsWith('return') || line.startsWith('if') ? 'text-primary' : 'text-foreground'}>
                            {line}
                          </span>
                        </div>
                      ))}
                    </code>
                  </pre>
                </div>

                {/* Output Area */}
                <div className="border-t border-border/50 p-4">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <Code2 className="w-3 h-3" />
                    Output
                  </div>
                  <div className="font-mono text-sm text-success">
                    [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
                  </div>
                </div>
              </GlassCard>

              {/* Floating Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.6 }}
                className="absolute -bottom-4 -left-4 glass-card px-4 py-2 rounded-xl flex items-center gap-2"
              >
                <Zap className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium">~120ms execution</span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Built for <span className="text-gradient">Developers</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Everything you need to write, run, and share code. No setup required.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <GlassCard className="p-8 h-full" hover>
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                    <feature.icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground">{feature.description}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard className="p-12 text-center relative overflow-hidden" glow>
              <div className="absolute inset-0 mesh-gradient opacity-50" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                  Ready to start coding?
                </h2>
                <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
                  Jump into any language and start executing code instantly. No downloads, no installations.
                </p>
                <Link
                  to="/programming"
                  className="inline-flex items-center gap-3 glow-button px-8 py-4 rounded-2xl text-primary-foreground font-semibold"
                >
                  <Play className="w-5 h-5" />
                  Launch Editor
                </Link>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border/50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Code2 className="w-5 h-5" />
            <span className="font-medium">CodeFlow</span>
            <span className="text-sm">• Open Source</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-muted-foreground">
            <Link to="/docs" className="hover:text-foreground transition-colors">Docs</Link>
            <Link to="/open-source" className="hover:text-foreground transition-colors">GitHub</Link>
            <span>MIT License</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
