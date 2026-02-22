import { useState } from "react";
import { motion } from "framer-motion";
import { Copy, ChevronDown, ChevronUp } from "lucide-react";

interface OutputPanelProps {
  stdout: string[];
  stderr: string[];
  isRunning: boolean;
  executionTime?: number;
  exitCode?: number;
}

type TabType = "output" | "errors" | "terminal";

export function OutputPanel({
  stdout,
  stderr,
  isRunning,
  executionTime,
  exitCode,
}: OutputPanelProps) {
  const [activeTab, setActiveTab] = useState<TabType>("output");
  const [isExpanded, setIsExpanded] = useState(true);

  const tabs: { id: TabType; label: string; count?: number }[] = [
    { id: "output", label: "OUTPUT" },
    { id: "errors", label: "ERRORS", count: stderr.length },
    { id: "terminal", label: "TERMINAL" },
  ];

  return (
    <div className={`flex flex-col border-t border-border/50 bg-card/50 transition-all ${isExpanded ? 'h-48' : 'h-9'}`}>
      {/* Tab Bar */}
      <div className="h-9 flex items-center justify-between px-3 border-b border-border/50 shrink-0">
        <div className="flex items-center gap-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 text-xs font-medium uppercase tracking-wide flex items-center gap-2 transition-colors rounded
                ${activeTab === tab.id
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
                }`}
            >
              {tab.label}
              {activeTab === tab.id && (
                <span className="w-1.5 h-1.5 rounded-full bg-success animate-pulse" />
              )}
              {tab.count !== undefined && tab.count > 0 && (
                <span className="ml-1 px-1.5 py-0.5 rounded bg-muted text-muted-foreground text-[10px]">
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="p-1 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors">
            <Copy className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-1 rounded hover:bg-muted/50 text-muted-foreground hover:text-foreground transition-colors"
          >
            {isExpanded ? (
              <ChevronDown className="w-3.5 h-3.5" />
            ) : (
              <ChevronUp className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Output Content */}
      {isExpanded && (
        <div className="flex-1 overflow-auto p-3 font-mono text-sm">
          {isRunning && (
            <div className="flex items-center gap-2 text-muted-foreground">
              <div className="w-3 h-3 border-2 border-primary border-t-transparent rounded-full animate-spin" />
              <span>Running...</span>
            </div>
          )}

          {!isRunning && activeTab === "output" && stdout.length > 0 && (
            <div className="space-y-0.5">
              {stdout.map((line, index) => (
                <div key={index} className="flex gap-2">
                  <span className="text-muted-foreground select-none w-20 shrink-0">
                    [{formatTime()}]
                  </span>
                  <span className={getLogColor(line)}>{line}</span>
                </div>
              ))}
              {exitCode !== undefined && (
                <div className="flex gap-2 mt-2">
                  <span className="text-muted-foreground select-none w-20 shrink-0">
                    [{formatTime()}]
                  </span>
                  <span className="text-muted-foreground">
                    {">> Process finished with exit code " + exitCode}
                  </span>
                </div>
              )}
            </div>
          )}

          {!isRunning && activeTab === "errors" && stderr.length > 0 && (
            <div className="space-y-1">
              {stderr.map((line, index) => (
                <div key={index} className="text-destructive">
                  {line}
                </div>
              ))}
            </div>
          )}

          {!isRunning && activeTab === "terminal" && (
            <div className="text-muted-foreground">
              <span className="text-success">$</span> _
            </div>
          )}

          {!isRunning && stdout.length === 0 && stderr.length === 0 && (
            <div className="text-muted-foreground text-center py-4">
              Click "Run" to execute your code
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function formatTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
}

function getLogColor(line: string): string {
  if (line.includes("INFO:")) return "text-muted-foreground";
  if (line.includes("SUCCESS:")) return "text-success";
  if (line.includes("ERROR:")) return "text-destructive";
  if (line.includes("WARNING:")) return "text-warning";
  return "text-foreground";
}
