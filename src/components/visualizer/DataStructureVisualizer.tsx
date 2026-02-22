import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, ArrowRight, RotateCcw } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

type DSType = "stack" | "queue" | "linked-list";

interface DSItem {
  id: number;
  value: number;
  state: "default" | "new" | "removing";
}

let idCounter = 0;

export function DataStructureVisualizer() {
  const [dsType, setDsType] = useState<DSType>("stack");
  const [items, setItems] = useState<DSItem[]>([]);
  const [inputVal, setInputVal] = useState("");
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog((prev) => [...prev.slice(-8), msg]);

  const push = useCallback(() => {
    const val = inputVal ? Number(inputVal) : Math.floor(Math.random() * 99) + 1;
    const newItem: DSItem = { id: idCounter++, value: val, state: "new" };

    if (dsType === "stack") {
      setItems((prev) => [newItem, ...prev]);
      addLog(`Push ${val} → top of stack`);
    } else if (dsType === "queue") {
      setItems((prev) => [...prev, newItem]);
      addLog(`Enqueue ${val} → back of queue`);
    } else {
      setItems((prev) => [...prev, newItem]);
      addLog(`Append ${val} → end of list`);
    }
    setInputVal("");

    // Reset "new" state
    setTimeout(() => {
      setItems((prev) => prev.map((i) => (i.id === newItem.id ? { ...i, state: "default" } : i)));
    }, 500);
  }, [dsType, inputVal]);

  const pop = useCallback(() => {
    if (items.length === 0) return;

    if (dsType === "stack") {
      addLog(`Pop ${items[0].value} ← top of stack`);
      setItems((prev) => prev.slice(1));
    } else if (dsType === "queue") {
      addLog(`Dequeue ${items[0].value} ← front of queue`);
      setItems((prev) => prev.slice(1));
    } else {
      addLog(`Remove ${items[items.length - 1].value} ← end of list`);
      setItems((prev) => prev.slice(0, -1));
    }
  }, [dsType, items]);

  const reset = () => {
    setItems([]);
    setLog([]);
    idCounter = 0;
  };

  const opLabels = {
    stack: { add: "Push", remove: "Pop" },
    queue: { add: "Enqueue", remove: "Dequeue" },
    "linked-list": { add: "Append", remove: "Remove Last" },
  };

  return (
    <div className="space-y-6">
      {/* Type Selector */}
      <div className="flex flex-wrap items-center gap-3">
        <div className="flex gap-1">
          {(["stack", "queue", "linked-list"] as DSType[]).map((type) => (
            <button
              key={type}
              onClick={() => { setDsType(type); reset(); }}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                dsType === type
                  ? "bg-primary text-primary-foreground"
                  : "glass-button text-muted-foreground hover:text-foreground"
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <div className="flex-1" />

        {/* Input & Actions */}
        <div className="flex items-center gap-2">
          <input
            type="number"
            placeholder="Value"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && push()}
            className="w-20 px-2 py-1.5 rounded-lg bg-muted border border-border text-foreground text-sm text-center"
          />
          <button
            onClick={push}
            className="glow-button px-3 py-1.5 rounded-lg text-primary-foreground text-xs font-medium flex items-center gap-1"
          >
            <Plus className="w-3.5 h-3.5" />
            {opLabels[dsType].add}
          </button>
          <button
            onClick={pop}
            disabled={items.length === 0}
            className="glass-button px-3 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1 disabled:opacity-30"
          >
            <Minus className="w-3.5 h-3.5" />
            {opLabels[dsType].remove}
          </button>
          <button onClick={reset} className="glass-button p-2 rounded-lg">
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Visualization */}
        <GlassCard className="p-6 lg:col-span-2">
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-4 flex items-center gap-2">
            <span className="capitalize">{dsType}</span>
            <span>•</span>
            <span>{items.length} items</span>
          </div>

          {dsType === "stack" ? (
            /* Stack: vertical, top is first */
            <div className="flex flex-col items-center gap-1 min-h-[200px]">
              {items.length === 0 && (
                <div className="text-sm text-muted-foreground italic py-8">Empty stack</div>
              )}
              <AnimatePresence>
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: -30, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, x: 50, scale: 0.8 }}
                    className={`w-40 h-10 rounded-lg border-2 flex items-center justify-center font-mono text-sm font-medium transition-colors ${
                      item.state === "new"
                        ? "border-success bg-success/20 text-success"
                        : i === 0
                        ? "border-primary bg-primary/10 text-primary"
                        : "border-border bg-muted/50 text-foreground"
                    }`}
                  >
                    {item.value}
                    {i === 0 && <span className="ml-2 text-xs text-muted-foreground">← top</span>}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : dsType === "queue" ? (
            /* Queue: horizontal, front is left */
            <div className="flex items-center gap-2 min-h-[100px] overflow-x-auto py-4">
              {items.length === 0 && (
                <div className="text-sm text-muted-foreground italic w-full text-center">Empty queue</div>
              )}
              <AnimatePresence>
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, x: 40, scale: 0.8 }}
                    animate={{ opacity: 1, x: 0, scale: 1 }}
                    exit={{ opacity: 0, x: -40, scale: 0.8 }}
                    className="flex items-center gap-2"
                  >
                    <div
                      className={`w-14 h-14 rounded-lg border-2 flex flex-col items-center justify-center font-mono text-sm font-medium shrink-0 transition-colors ${
                        item.state === "new"
                          ? "border-success bg-success/20 text-success"
                          : i === 0
                          ? "border-warning bg-warning/10 text-warning"
                          : i === items.length - 1
                          ? "border-primary bg-primary/10 text-primary"
                          : "border-border bg-muted/50 text-foreground"
                      }`}
                    >
                      {item.value}
                      <span className="text-[9px] text-muted-foreground">
                        {i === 0 ? "front" : i === items.length - 1 ? "back" : ""}
                      </span>
                    </div>
                    {i < items.length - 1 && <ArrowRight className="w-4 h-4 text-muted-foreground/50 shrink-0" />}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          ) : (
            /* Linked List: horizontal with arrows */
            <div className="flex items-center gap-1 min-h-[100px] overflow-x-auto py-4">
              {items.length === 0 && (
                <div className="text-sm text-muted-foreground italic w-full text-center">Empty list</div>
              )}
              <AnimatePresence>
                {items.map((item, i) => (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    className="flex items-center gap-1"
                  >
                    <div
                      className={`flex items-center border-2 rounded-lg overflow-hidden shrink-0 transition-colors ${
                        item.state === "new"
                          ? "border-success"
                          : i === 0
                          ? "border-primary"
                          : "border-border"
                      }`}
                    >
                      <div className="w-12 h-12 flex items-center justify-center font-mono text-sm font-medium bg-muted/50">
                        {item.value}
                      </div>
                      <div className="w-8 h-12 flex items-center justify-center border-l border-border bg-muted/30">
                        <ArrowRight className="w-3 h-3 text-muted-foreground" />
                      </div>
                    </div>
                    {i < items.length - 1 && <ArrowRight className="w-3 h-3 text-muted-foreground/40 shrink-0" />}
                  </motion.div>
                ))}
              </AnimatePresence>
              {items.length > 0 && (
                <div className="px-2 py-1 rounded text-xs text-muted-foreground font-mono shrink-0">null</div>
              )}
            </div>
          )}
        </GlassCard>

        {/* Operation Log */}
        <GlassCard className="p-4">
          <div className="text-xs text-muted-foreground uppercase tracking-wide mb-3">Operation Log</div>
          <div className="space-y-1.5 font-mono text-xs">
            {log.length === 0 && <p className="text-muted-foreground italic">No operations yet</p>}
            <AnimatePresence>
              {log.map((entry, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-muted-foreground"
                >
                  <span className="text-primary">›</span> {entry}
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
