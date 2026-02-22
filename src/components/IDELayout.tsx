import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  Search,
  GitBranch,
  Puzzle,
  Settings,
  FolderOpen,
  History,
  Filter,
  X,
  Code2,
  Database,
  Github,
  Check,
  Cloud,
} from "lucide-react";

interface IDELayoutProps {
  children: React.ReactNode;
  fileName?: string;
  language?: string;
  languageVersion?: string;
  lineNumber?: number;
  columnNumber?: number;
  errors?: number;
  warnings?: number;
}

const sidebarItems = [
  { icon: FileText, label: "Explorer", path: null },
  { icon: Search, label: "Search", path: null },
  { icon: GitBranch, label: "Source Control", path: null },
  { icon: Puzzle, label: "Extensions", path: null },
];

const navItems = [
  { path: "/programming", label: "Projects" },
  { path: "/databases", label: "Databases" },
  { path: "/docs", label: "Docs" },
];

export function IDELayout({
  children,
  fileName = "main.py",
  language = "Python",
  languageVersion = "3.11",
  lineNumber = 1,
  columnNumber = 1,
  errors = 0,
  warnings = 0,
}: IDELayoutProps) {
  const location = useLocation();
  const [activeTab] = useState(0);

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden">
      {/* Top Navbar */}
      <header className="h-12 flex items-center justify-between px-4 border-b border-border/50 bg-card/80 backdrop-blur-sm shrink-0">
        <div className="flex items-center gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Code2 className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="text-sm font-semibold tracking-tight uppercase">
              Unified Code
            </span>
          </Link>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 text-sm font-medium transition-colors rounded-md
                  ${location.pathname.startsWith(item.path)
                    ? "text-foreground"
                    : "text-muted-foreground hover:text-foreground"
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {/* Synced Status */}
          <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted/50 text-xs text-muted-foreground">
            <Cloud className="w-3.5 h-3.5 text-success" />
            <span className="uppercase tracking-wide font-medium">Synced</span>
          </div>

          {/* GitHub Button */}
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-md bg-muted hover:bg-muted/80 text-sm font-medium transition-colors"
          >
            <Github className="w-4 h-4" />
            <span className="hidden sm:inline">GitHub</span>
          </a>

          {/* Avatar */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <span className="text-xs font-bold text-primary-foreground">U</span>
          </div>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Left Sidebar - Icon Bar */}
        <aside className="w-12 bg-sidebar-background border-r border-border/50 flex flex-col items-center py-3 gap-1 shrink-0">
          {sidebarItems.map((item, index) => (
            <button
              key={index}
              className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors
                ${index === 0
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                }`}
            >
              <item.icon className="w-5 h-5" />
            </button>
          ))}

          <div className="flex-1" />

          <button className="w-10 h-10 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* File Tabs / Breadcrumb Bar */}
          <div className="h-9 flex items-center px-3 border-b border-border/50 bg-card/50 shrink-0">
            <div className="flex items-center gap-2 text-sm">
              <FolderOpen className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">src</span>
              <span className="text-muted-foreground">/</span>
              <div className="flex items-center gap-2 px-2 py-1 rounded bg-muted/50">
                <span className="text-foreground">{fileName}</span>
                <button className="hover:bg-muted p-0.5 rounded">
                  <X className="w-3 h-3 text-muted-foreground hover:text-foreground" />
                </button>
              </div>
            </div>

            <div className="flex-1" />

            <span className="text-xs text-muted-foreground uppercase tracking-wide">
              {language} {languageVersion}
            </span>
          </div>

          {/* Editor Toolbar */}
          <div className="h-10 flex items-center px-3 border-b border-border/50 bg-card/30 shrink-0">
            <div className="flex items-center gap-2">
              <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                <FileText className="w-4 h-4" />
              </button>
              <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                <History className="w-4 h-4" />
              </button>
              <button className="p-1.5 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
                <Filter className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Editor Content */}
          <div className="flex-1 overflow-hidden">
            {children}
          </div>
        </div>
      </div>

      {/* Status Bar */}
      <footer className="h-6 flex items-center justify-between px-3 border-t border-border/50 bg-card/80 text-xs shrink-0">
        <div className="flex items-center gap-4">
          {/* Git Branch */}
          <div className="flex items-center gap-1.5 text-muted-foreground">
            <GitBranch className="w-3.5 h-3.5" />
            <span>main*</span>
          </div>

          {/* Errors & Warnings */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-muted-foreground">
              <X className="w-3 h-3 text-destructive" />
              {errors}
            </span>
            <span className="flex items-center gap-1 text-muted-foreground">
              <span className="text-warning">⚠</span>
              {warnings}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4 text-muted-foreground">
          <span>Ln {lineNumber}, Col {columnNumber}</span>
          <span>UTF-8</span>
          <span>{language} {languageVersion}</span>
          <Check className="w-3.5 h-3.5" />
        </div>
      </footer>
    </div>
  );
}
