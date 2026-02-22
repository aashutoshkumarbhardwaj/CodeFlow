import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

interface TreeNode {
  id: string;
  label: string;
  value?: number | string;
  children: TreeNode[];
  state: "default" | "active" | "computing" | "resolved";
  x: number;
  y: number;
}

type RecursionType = "fibonacci" | "factorial" | "power";

interface RecursionStep {
  tree: TreeNode;
  description: string;
  activeId: string;
}

const stateColors: Record<TreeNode["state"], string> = {
  default: "border-muted-foreground/30 bg-muted/50",
  active: "border-warning bg-warning/20",
  computing: "border-primary bg-primary/20",
  resolved: "border-success bg-success/20",
};

let nodeCounter = 0;

function buildFibTree(n: number, x: number, y: number, spread: number): TreeNode {
  const id = `fib-${nodeCounter++}`;
  if (n <= 1) {
    return { id, label: `fib(${n})`, value: n, children: [], state: "default", x, y };
  }
  const left = buildFibTree(n - 1, x - spread, y + 70, spread * 0.55);
  const right = buildFibTree(n - 2, x + spread, y + 70, spread * 0.55);
  return { id, label: `fib(${n})`, children: [left, right], state: "default", x, y };
}

function buildFactTree(n: number, x: number, y: number): TreeNode {
  const id = `fact-${nodeCounter++}`;
  if (n <= 1) {
    return { id, label: `${n}!`, value: 1, children: [], state: "default", x, y };
  }
  const child = buildFactTree(n - 1, x, y + 70);
  return { id, label: `${n}!`, children: [child], state: "default", x, y };
}

function buildPowerTree(base: number, exp: number, x: number, y: number, spread: number): TreeNode {
  const id = `pow-${nodeCounter++}`;
  if (exp === 0) {
    return { id, label: `${base}^0`, value: 1, children: [], state: "default", x, y };
  }
  if (exp === 1) {
    return { id, label: `${base}^1`, value: base, children: [], state: "default", x, y };
  }
  const half = Math.floor(exp / 2);
  const left = buildPowerTree(base, half, x - spread, y + 70, spread * 0.6);
  if (exp % 2 === 0) {
    return { id, label: `${base}^${exp}`, children: [left], state: "default", x, y };
  }
  const right = buildPowerTree(base, exp - half, x + spread, y + 70, spread * 0.6);
  return { id, label: `${base}^${exp}`, children: [left, right], state: "default", x, y };
}

// Flatten DFS order for step generation
function dfsOrder(node: TreeNode): string[] {
  const result: string[] = [node.id];
  for (const child of node.children) {
    result.push(...dfsOrder(child));
  }
  return result;
}

function cloneTree(node: TreeNode): TreeNode {
  return { ...node, children: node.children.map(cloneTree) };
}

function findNode(node: TreeNode, id: string): TreeNode | null {
  if (node.id === id) return node;
  for (const child of node.children) {
    const found = findNode(child, id);
    if (found) return found;
  }
  return null;
}

function generateSteps(tree: TreeNode): RecursionStep[] {
  const steps: RecursionStep[] = [];
  const ids = dfsOrder(tree);

  // Forward pass: activate each node
  for (const id of ids) {
    const t = cloneTree(tree);
    const node = findNode(t, id)!;
    node.state = "active";
    steps.push({ tree: t, description: `Calling ${node.label}`, activeId: id });
  }

  // Backward pass: resolve from leaves
  const resolved = new Set<string>();
  for (const id of [...ids].reverse()) {
    const t = cloneTree(steps[steps.length - 1].tree);
    const node = findNode(t, id)!;
    node.state = "resolved";
    resolved.add(id);
    // Update all resolved nodes
    for (const rid of resolved) {
      const rn = findNode(t, rid);
      if (rn) rn.state = "resolved";
    }
    steps.push({ tree: t, description: `Resolved ${node.label}${node.value !== undefined ? ` = ${node.value}` : ""}`, activeId: id });
  }

  return steps;
}

function renderTree(node: TreeNode, parentX?: number, parentY?: number): JSX.Element[] {
  const elements: JSX.Element[] = [];

  // Draw line to parent
  if (parentX !== undefined && parentY !== undefined) {
    elements.push(
      <line
        key={`line-${node.id}`}
        x1={parentX}
        y1={parentY + 16}
        x2={node.x}
        y2={node.y - 16}
        className="stroke-muted-foreground/30"
        strokeWidth={1.5}
      />
    );
  }

  // Draw children first (behind nodes)
  for (const child of node.children) {
    elements.push(...renderTree(child, node.x, node.y));
  }

  // Draw node
  elements.push(
    <g key={node.id}>
      <foreignObject x={node.x - 30} y={node.y - 16} width={60} height={32}>
        <div
          className={`w-full h-full rounded-lg border-2 flex items-center justify-center text-xs font-mono font-medium transition-all duration-300 ${stateColors[node.state]}`}
        >
          {node.state === "resolved" && node.value !== undefined
            ? `${node.value}`
            : node.label}
        </div>
      </foreignObject>
    </g>
  );

  return elements;
}

export function RecursionVisualizer() {
  const [recursionType, setRecursionType] = useState<RecursionType>("fibonacci");
  const [inputValue, setInputValue] = useState(5);
  const [steps, setSteps] = useState<RecursionStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const init = useCallback(() => {
    nodeCounter = 0;
    let tree: TreeNode;
    const centerX = 300;
    if (recursionType === "fibonacci") {
      tree = buildFibTree(Math.min(inputValue, 7), centerX, 30, 130);
    } else if (recursionType === "factorial") {
      tree = buildFactTree(Math.min(inputValue, 8), centerX, 30);
    } else {
      tree = buildPowerTree(2, Math.min(inputValue, 8), centerX, 30, 130);
    }
    const newSteps = generateSteps(tree);
    setSteps(newSteps);
    setCurrentStep(0);
    setIsPlaying(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [recursionType, inputValue]);

  useEffect(() => { init(); }, [init]);

  useEffect(() => {
    if (isPlaying && currentStep < steps.length - 1) {
      intervalRef.current = setInterval(() => {
        setCurrentStep((prev) => {
          if (prev >= steps.length - 1) {
            setIsPlaying(false);
            if (intervalRef.current) clearInterval(intervalRef.current);
            return prev;
          }
          return prev + 1;
        });
      }, 600);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, steps.length, currentStep]);

  const currentTree = steps[currentStep]?.tree;
  const description = steps[currentStep]?.description || "";

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1">
          {(["fibonacci", "factorial", "power"] as RecursionType[]).map((type) => (
            <button
              key={type}
              onClick={() => setRecursionType(type)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                recursionType === type
                  ? "bg-primary text-primary-foreground"
                  : "glass-button text-muted-foreground hover:text-foreground"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>n =</span>
          <input
            type="number"
            min={1}
            max={8}
            value={inputValue}
            onChange={(e) => setInputValue(Number(e.target.value))}
            className="w-14 px-2 py-1 rounded-lg bg-muted border border-border text-foreground text-center"
          />
        </div>

        <div className="flex-1" />

        <div className="flex items-center gap-2">
          <button onClick={init} className="glass-button p-2 rounded-lg">
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="glow-button p-2 rounded-lg text-primary-foreground"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <button
            onClick={() => setCurrentStep((s) => Math.min(s + 1, steps.length - 1))}
            disabled={currentStep >= steps.length - 1}
            className="glass-button p-2 rounded-lg disabled:opacity-30"
          >
            <SkipForward className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Tree Visualization */}
      <GlassCard className="p-6 overflow-x-auto">
        <svg width="600" height={recursionType === "factorial" ? 400 : 320} className="w-full" viewBox="0 0 600 320">
          {currentTree && renderTree(currentTree)}
        </svg>

        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{description}</p>
          <span className="text-xs text-muted-foreground">
            Step {currentStep + 1}/{steps.length}
          </span>
        </div>

        <div className="mt-2 h-1 rounded-full bg-muted overflow-hidden">
          <div
            className="h-full bg-primary transition-all duration-100"
            style={{ width: `${((currentStep + 1) / steps.length) * 100}%` }}
          />
        </div>
      </GlassCard>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 text-xs">
        {[
          { state: "default", label: "Pending" },
          { state: "active", label: "Calling" },
          { state: "resolved", label: "Resolved" },
        ].map(({ state, label }) => (
          <div key={state} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm border ${stateColors[state as TreeNode["state"]]}`} />
            <span className="text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
