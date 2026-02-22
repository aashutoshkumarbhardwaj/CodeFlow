import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, RotateCcw, SkipForward, FastForward } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

type SortAlgorithm = "bubble" | "selection" | "insertion" | "merge" | "quick";

interface BarState {
  value: number;
  state: "default" | "comparing" | "swapping" | "sorted" | "pivot";
}

interface SortStep {
  array: BarState[];
  description: string;
}

function generateArray(size: number): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

// Generate all steps for an algorithm
function generateBubbleSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const a = [...arr];
  const n = a.length;
  const makeBar = (v: number, s: BarState["state"] = "default"): BarState => ({ value: v, state: s });

  steps.push({ array: a.map((v) => makeBar(v)), description: "Starting Bubble Sort..." });

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      const snap = a.map((v, idx) => makeBar(v, idx >= n - i ? "sorted" : "default"));
      snap[j].state = "comparing";
      snap[j + 1].state = "comparing";
      steps.push({ array: [...snap], description: `Comparing ${a[j]} and ${a[j + 1]}` });

      if (a[j] > a[j + 1]) {
        [a[j], a[j + 1]] = [a[j + 1], a[j]];
        const swapSnap = a.map((v, idx) => makeBar(v, idx >= n - i ? "sorted" : "default"));
        swapSnap[j].state = "swapping";
        swapSnap[j + 1].state = "swapping";
        steps.push({ array: [...swapSnap], description: `Swapped ${a[j]} and ${a[j + 1]}` });
      }
    }
  }
  steps.push({ array: a.map((v) => makeBar(v, "sorted")), description: "Bubble Sort complete!" });
  return steps;
}

function generateSelectionSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const a = [...arr];
  const n = a.length;
  const makeBar = (v: number, s: BarState["state"] = "default"): BarState => ({ value: v, state: s });

  steps.push({ array: a.map((v) => makeBar(v)), description: "Starting Selection Sort..." });

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      const snap = a.map((v, idx) => makeBar(v, idx < i ? "sorted" : "default"));
      snap[minIdx].state = "pivot";
      snap[j].state = "comparing";
      steps.push({ array: [...snap], description: `Checking if ${a[j]} < ${a[minIdx]}` });
      if (a[j] < a[minIdx]) minIdx = j;
    }
    if (minIdx !== i) {
      [a[i], a[minIdx]] = [a[minIdx], a[i]];
      const swapSnap = a.map((v, idx) => makeBar(v, idx < i ? "sorted" : "default"));
      swapSnap[i].state = "swapping";
      swapSnap[minIdx].state = "swapping";
      steps.push({ array: [...swapSnap], description: `Swapped ${a[i]} and ${a[minIdx]}` });
    }
  }
  steps.push({ array: a.map((v) => makeBar(v, "sorted")), description: "Selection Sort complete!" });
  return steps;
}

function generateInsertionSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const a = [...arr];
  const n = a.length;
  const makeBar = (v: number, s: BarState["state"] = "default"): BarState => ({ value: v, state: s });

  steps.push({ array: a.map((v) => makeBar(v)), description: "Starting Insertion Sort..." });

  for (let i = 1; i < n; i++) {
    const key = a[i];
    let j = i - 1;
    const snap1 = a.map((v, idx) => makeBar(v, idx < i ? "sorted" : "default"));
    snap1[i].state = "pivot";
    steps.push({ array: [...snap1], description: `Inserting ${key} into sorted portion` });

    while (j >= 0 && a[j] > key) {
      a[j + 1] = a[j];
      const snap2 = a.map((v, idx) => makeBar(v));
      snap2[j].state = "swapping";
      snap2[j + 1].state = "swapping";
      steps.push({ array: [...snap2], description: `Shifting ${a[j]} right` });
      j--;
    }
    a[j + 1] = key;
  }
  steps.push({ array: a.map((v) => makeBar(v, "sorted")), description: "Insertion Sort complete!" });
  return steps;
}

function generateQuickSteps(arr: number[]): SortStep[] {
  const steps: SortStep[] = [];
  const a = [...arr];
  const makeBar = (v: number, s: BarState["state"] = "default"): BarState => ({ value: v, state: s });

  steps.push({ array: a.map((v) => makeBar(v)), description: "Starting Quick Sort..." });

  function quickSort(lo: number, hi: number) {
    if (lo >= hi) return;
    const pivot = a[hi];
    const snap = a.map((v) => makeBar(v));
    snap[hi].state = "pivot";
    steps.push({ array: [...snap], description: `Pivot: ${pivot}` });

    let i = lo;
    for (let j = lo; j < hi; j++) {
      const cSnap = a.map((v) => makeBar(v));
      cSnap[hi].state = "pivot";
      cSnap[j].state = "comparing";
      steps.push({ array: [...cSnap], description: `Comparing ${a[j]} with pivot ${pivot}` });

      if (a[j] < pivot) {
        [a[i], a[j]] = [a[j], a[i]];
        i++;
      }
    }
    [a[i], a[hi]] = [a[hi], a[i]];
    const sSnap = a.map((v) => makeBar(v));
    sSnap[i].state = "sorted";
    steps.push({ array: [...sSnap], description: `Pivot ${pivot} placed at index ${i}` });

    quickSort(lo, i - 1);
    quickSort(i + 1, hi);
  }

  quickSort(0, a.length - 1);
  steps.push({ array: a.map((v) => makeBar(v, "sorted")), description: "Quick Sort complete!" });
  return steps;
}

const algorithms: Record<SortAlgorithm, { name: string; complexity: string; generate: (a: number[]) => SortStep[] }> = {
  bubble: { name: "Bubble Sort", complexity: "O(n²)", generate: generateBubbleSteps },
  selection: { name: "Selection Sort", complexity: "O(n²)", generate: generateSelectionSteps },
  insertion: { name: "Insertion Sort", complexity: "O(n²)", generate: generateInsertionSteps },
  quick: { name: "Quick Sort", complexity: "O(n log n)", generate: generateQuickSteps },
  merge: { name: "Merge Sort", complexity: "O(n log n)", generate: generateBubbleSteps }, // simplified
};

const stateColors: Record<BarState["state"], string> = {
  default: "bg-primary/60",
  comparing: "bg-warning",
  swapping: "bg-destructive",
  sorted: "bg-success",
  pivot: "bg-accent",
};

export function SortingVisualizer() {
  const [algorithm, setAlgorithm] = useState<SortAlgorithm>("bubble");
  const [arraySize, setArraySize] = useState(20);
  const [speed, setSpeed] = useState(100);
  const [steps, setSteps] = useState<SortStep[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const initArray = useCallback(() => {
    const arr = generateArray(arraySize);
    const newSteps = algorithms[algorithm].generate(arr);
    setSteps(newSteps);
    setCurrentStep(0);
    setIsPlaying(false);
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, [algorithm, arraySize]);

  useEffect(() => {
    initArray();
  }, [initArray]);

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
      }, speed);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [isPlaying, speed, steps.length, currentStep]);

  const currentArray = steps[currentStep]?.array || [];
  const description = steps[currentStep]?.description || "";
  const maxVal = Math.max(...currentArray.map((b) => b.value), 1);

  return (
    <div className="space-y-6">
      {/* Controls */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Algorithm Selector */}
        <div className="flex gap-1 flex-wrap">
          {(Object.keys(algorithms) as SortAlgorithm[]).map((algo) => (
            <button
              key={algo}
              onClick={() => { setAlgorithm(algo); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                algorithm === algo
                  ? "bg-primary text-primary-foreground"
                  : "glass-button text-muted-foreground hover:text-foreground"
              }`}
            >
              {algorithms[algo].name}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        {/* Playback Controls */}
        <div className="flex items-center gap-2">
          <button onClick={initArray} className="glass-button p-2 rounded-lg" title="Reset">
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

        {/* Speed Control */}
        <div className="flex items-center gap-2">
          <FastForward className="w-3.5 h-3.5 text-muted-foreground" />
          <input
            type="range"
            min="10"
            max="500"
            value={510 - speed}
            onChange={(e) => setSpeed(510 - Number(e.target.value))}
            className="w-20 accent-primary"
          />
        </div>

        {/* Size Control */}
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span>Size:</span>
          <input
            type="range"
            min="8"
            max="50"
            value={arraySize}
            onChange={(e) => setArraySize(Number(e.target.value))}
            className="w-20 accent-primary"
          />
          <span>{arraySize}</span>
        </div>
      </div>

      {/* Visualization */}
      <GlassCard className="p-6">
        <div className="flex items-end justify-center gap-[2px] h-64">
          {currentArray.map((bar, i) => (
            <motion.div
              key={i}
              layout
              className={`rounded-t-sm ${stateColors[bar.state]}`}
              style={{
                height: `${(bar.value / maxVal) * 100}%`,
                width: `${Math.max(100 / currentArray.length - 1, 2)}%`,
              }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
            />
          ))}
        </div>

        {/* Step Info */}
        <div className="mt-4 flex items-center justify-between">
          <p className="text-sm text-muted-foreground">{description}</p>
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <span>Step {currentStep + 1}/{steps.length}</span>
            <span>•</span>
            <span>{algorithms[algorithm].complexity}</span>
          </div>
        </div>

        {/* Progress Bar */}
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
          { state: "default", label: "Unsorted" },
          { state: "comparing", label: "Comparing" },
          { state: "swapping", label: "Swapping" },
          { state: "pivot", label: "Pivot" },
          { state: "sorted", label: "Sorted" },
        ].map(({ state, label }) => (
          <div key={state} className="flex items-center gap-1.5">
            <div className={`w-3 h-3 rounded-sm ${stateColors[state as BarState["state"]]}`} />
            <span className="text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
