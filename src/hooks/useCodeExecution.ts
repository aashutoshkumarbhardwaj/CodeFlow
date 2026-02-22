import { useState, useCallback } from "react";

export interface ExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  executionTimeMs: number;
}

export interface ExecutionState {
  isRunning: boolean;
  result: ExecutionResult | null;
  error: string | null;
}

// Mock execution for demo - in production, this calls the real backend API
const mockExecute = async (language: string, code: string): Promise<ExecutionResult> => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 500 + Math.random() * 500));

  // Generate mock output based on language
  const outputs: Record<string, string> = {
    python: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci sequence: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    javascript: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci sequence: [ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ]\n",
    typescript: "Hello, Developer! You are logged in as admin 🚀\nFibonacci sequence: [ 0, 1, 1, 2, 3, 5, 8, 13, 21, 34 ]\n",
    java: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    cpp: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: 0 1 1 2 3 5 8 13 21 34\n",
    csharp: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    go: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0 1 1 2 3 5 8 13 21 34]\n",
    php: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: 0, 1, 1, 2, 3, 5, 8, 13, 21, 34\n",
    sql: "┌────┬─────────┬──────────────────────┬─────────────────────┐\n│ id │ name    │ email                │ created_at          │\n├────┼─────────┼──────────────────────┼─────────────────────┤\n│ 1  │ Alice   │ alice@example.com    │ 2024-01-15 10:30:00 │\n│ 2  │ Bob     │ bob@example.com      │ 2024-01-15 10:30:00 │\n│ 3  │ Charlie │ charlie@example.com  │ 2024-01-15 10:30:00 │\n└────┴─────────┴──────────────────────┴─────────────────────┘\n3 rows returned\n",
    rust: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    kotlin: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    swift: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    ruby: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    bash: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: 0 1 1 2 3 5 8 13 21 34\n",
    dart: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n",
    r: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: 0 1 1 2 3 5 8 13 21 34\n",
    haskell: "Hello, Developer! Welcome to CodeFlow 🚀\nFibonacci: [0,1,1,2,3,5,8,13,21,34]\n",
    assembly: "Hello, Developer! Welcome to CodeFlow\n",
  };

  return {
    stdout: outputs[language] || "Execution completed successfully.\n",
    stderr: "",
    exitCode: 0,
    executionTimeMs: Math.floor(80 + Math.random() * 150),
  };
};

export function useCodeExecution() {
  const [state, setState] = useState<ExecutionState>({
    isRunning: false,
    result: null,
    error: null,
  });

  const execute = useCallback(async (language: string, code: string) => {
    setState({ isRunning: true, result: null, error: null });

    try {
      // In production, replace with real API call:
      // const response = await fetch('/api/execute', {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify({ language, code }),
      // });
      // const result = await response.json();

      const result = await mockExecute(language, code);
      setState({ isRunning: false, result, error: null });
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Execution failed";
      setState({ isRunning: false, result: null, error: errorMessage });
      throw err;
    }
  }, []);

  const reset = useCallback(() => {
    setState({ isRunning: false, result: null, error: null });
  }, []);

  return { ...state, execute, reset };
}
