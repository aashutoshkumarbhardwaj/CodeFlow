import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  Code2, 
  FileJson, 
  FileCode, 
  Coffee, 
  Terminal,
  Braces,
  Hash,
  Server,
  Database,
  Cpu,
  Gem,
  Smartphone,
  BarChart3,
  Binary,
  Boxes,
  Flame,
} from "lucide-react";
import { LanguageCard } from "@/components/LanguageCard";

const languages = [
  {
    name: "Python",
    description: "Versatile language for data science, AI, web development, and automation",
    icon: Terminal,
    color: "#3776AB",
    path: "/programming/python",
  },
  {
    name: "JavaScript",
    description: "The language of the web. Build interactive websites and applications",
    icon: FileJson,
    color: "#F7DF1E",
    path: "/programming/javascript",
  },
  {
    name: "TypeScript",
    description: "JavaScript with syntax for types. Build scalable applications",
    icon: Braces,
    color: "#3178C6",
    path: "/programming/typescript",
  },
  {
    name: "Java",
    description: "Enterprise-grade language for building robust applications",
    icon: Coffee,
    color: "#ED8B00",
    path: "/programming/java",
  },
  {
    name: "C++",
    description: "High-performance language for systems programming and games",
    icon: Hash,
    color: "#00599C",
    path: "/programming/cpp",
  },
  {
    name: "C#",
    description: "Modern language for Windows, web, and game development with Unity",
    icon: Code2,
    color: "#512BD4",
    path: "/programming/csharp",
  },
  {
    name: "Go",
    description: "Simple, reliable language built for scalable systems",
    icon: Server,
    color: "#00ADD8",
    path: "/programming/go",
  },
  {
    name: "PHP",
    description: "Popular server-side language powering millions of websites",
    icon: FileCode,
    color: "#777BB4",
    path: "/programming/php",
  },
  {
    name: "Rust",
    description: "Memory-safe systems language for performance-critical applications",
    icon: Flame,
    color: "#DEA584",
    path: "/programming/rust",
  },
  {
    name: "Kotlin",
    description: "Modern, concise language for Android and server-side development",
    icon: Boxes,
    color: "#7F52FF",
    path: "/programming/kotlin",
  },
  {
    name: "Swift",
    description: "Fast, safe language by Apple for iOS, macOS, and beyond",
    icon: Smartphone,
    color: "#F05138",
    path: "/programming/swift",
  },
  {
    name: "Ruby",
    description: "Elegant, productive language optimized for developer happiness",
    icon: Gem,
    color: "#CC342D",
    path: "/programming/ruby",
  },
  {
    name: "Bash",
    description: "Unix shell scripting for automation and system administration",
    icon: Terminal,
    color: "#4EAA25",
    path: "/programming/bash",
  },
  {
    name: "Dart",
    description: "Client-optimized language for building fast apps with Flutter",
    icon: Cpu,
    color: "#0175C2",
    path: "/programming/dart",
  },
  {
    name: "R",
    description: "Statistical computing and graphics for data analysis",
    icon: BarChart3,
    color: "#276DC3",
    path: "/programming/r",
  },
  {
    name: "Haskell",
    description: "Purely functional language with strong static typing",
    icon: Binary,
    color: "#5D4F85",
    path: "/programming/haskell",
  },
  {
    name: "Assembly",
    description: "Low-level language for direct hardware control",
    icon: Cpu,
    color: "#6E4C13",
    path: "/programming/assembly",
  },
  {
    name: "SQL",
    description: "Query language for managing and analyzing data in databases",
    icon: Database,
    color: "#336791",
    path: "/programming/sql",
  },
];

export default function Programming() {
  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 dot-pattern pointer-events-none opacity-20" />

      <div className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card text-sm text-primary font-medium mb-6">
              <Code2 className="w-4 h-4" />
              {languages.length} Languages Available
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Programming <span className="text-gradient">Languages</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Choose your language and start coding. Each editor comes with syntax highlighting, 
              auto-completion, and instant execution.
            </p>
          </motion.div>

          {/* Language Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {languages.map((lang, index) => (
              <LanguageCard key={lang.name} {...lang} index={index} />
            ))}
          </div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-center mt-16"
          >
            <p className="text-muted-foreground mb-4">
              Don't see your language? We're always adding more.
            </p>
            <Link
              to="/open-source"
              className="glass-button px-6 py-3 rounded-xl text-sm font-medium inline-flex items-center gap-2"
            >
              Request a Language
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
