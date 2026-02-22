import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Editor from "@monaco-editor/react";
import { Play, Clock, CheckCircle2, Trophy, Flame, ArrowRight } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { useGamification } from "@/contexts/GamificationContext";
import { useCodeExecution } from "@/hooks/useCodeExecution";
import { toast } from "sonner";

// Daily challenges rotate by day-of-year
const challenges = [
  {
    title: "Reverse a String",
    description: "Write a function that reverses a given string without using built-in reverse methods.",
    language: "python",
    monacoLanguage: "python",
    starterCode: `# Reverse the string without using [::-1] or .reverse()
def reverse_string(s):
    # Your code here
    pass

# Test
print(reverse_string("CodeFlow"))  # Expected: "wolFedoC"
`,
    expectedOutput: "wolFedoC",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "FizzBuzz",
    description: "Print numbers 1-20. For multiples of 3 print 'Fizz', for 5 print 'Buzz', for both print 'FizzBuzz'.",
    language: "javascript",
    monacoLanguage: "javascript",
    starterCode: `// FizzBuzz: Print 1-20 with the FizzBuzz rules
function fizzBuzz(n) {
  // Your code here
}

fizzBuzz(20);
`,
    expectedOutput: "FizzBuzz",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "Find the Maximum",
    description: "Find the maximum value in an array without using built-in max functions.",
    language: "python",
    monacoLanguage: "python",
    starterCode: `# Find the maximum value without using max()
def find_max(arr):
    # Your code here
    pass

print(find_max([3, 7, 2, 9, 1, 5]))  # Expected: 9
`,
    expectedOutput: "9",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "Palindrome Check",
    description: "Check if a given string is a palindrome (reads the same forwards and backwards).",
    language: "python",
    monacoLanguage: "python",
    starterCode: `# Check if a string is a palindrome
def is_palindrome(s):
    # Your code here
    pass

print(is_palindrome("racecar"))  # Expected: True
print(is_palindrome("hello"))    # Expected: False
`,
    expectedOutput: "True",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "Count Vowels",
    description: "Count the number of vowels in a given string.",
    language: "javascript",
    monacoLanguage: "javascript",
    starterCode: `// Count vowels in a string
function countVowels(str) {
  // Your code here
}

console.log(countVowels("CodeFlow Platform"));  // Expected: 5
`,
    expectedOutput: "5",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "Sum of Digits",
    description: "Calculate the sum of all digits in a number.",
    language: "python",
    monacoLanguage: "python",
    starterCode: `# Sum all digits of a number
def sum_digits(n):
    # Your code here
    pass

print(sum_digits(12345))  # Expected: 15
`,
    expectedOutput: "15",
    xpReward: 50,
    difficulty: "Easy",
  },
  {
    title: "Two Sum",
    description: "Find two numbers in an array that add up to a target value. Return their indices.",
    language: "python",
    monacoLanguage: "python",
    starterCode: `# Find two indices whose values sum to target
def two_sum(nums, target):
    # Your code here
    pass

print(two_sum([2, 7, 11, 15], 9))  # Expected: [0, 1]
`,
    expectedOutput: "[0, 1]",
    xpReward: 75,
    difficulty: "Medium",
  },
];

function getDailyChallenge() {
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  );
  return challenges[dayOfYear % challenges.length];
}

export default function DailyChallenge() {
  const challenge = getDailyChallenge();
  const { state, completeDailyChallenge } = useGamification();
  const { isRunning, result, error, execute } = useCodeExecution();
  const [code, setCode] = useState(challenge.starterCode);
  const today = new Date().toISOString().split("T")[0];
  const isCompleted = state.dailyChallengeCompleted === today;

  const handleRun = useCallback(async () => {
    await execute(challenge.language, code);
  }, [challenge.language, code, execute]);

  const handleSubmit = useCallback(async () => {
    await execute(challenge.language, code);
    // In a real app we'd check output against expected; for now, mark complete
    completeDailyChallenge();
    toast.success("🎉 Daily Challenge Complete!", {
      description: `+${challenge.xpReward} XP earned!`,
    });
  }, [challenge, code, execute, completeDailyChallenge]);

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 dot-pattern pointer-events-none opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 rounded-xl bg-warning/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-warning" />
            </div>
            <div>
              <h1 className="text-2xl font-bold">Daily Challenge</h1>
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Challenge Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
          >
            <GlassCard className="p-6 h-full">
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  challenge.difficulty === "Easy" 
                    ? "bg-success/20 text-success" 
                    : challenge.difficulty === "Medium"
                    ? "bg-warning/20 text-warning"
                    : "bg-destructive/20 text-destructive"
                }`}>
                  {challenge.difficulty}
                </span>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Trophy className="w-3 h-3" />
                  +{challenge.xpReward} XP
                </span>
              </div>

              <h2 className="text-xl font-bold mb-3">{challenge.title}</h2>
              <p className="text-muted-foreground text-sm mb-6">{challenge.description}</p>

              {isCompleted ? (
                <div className="flex items-center gap-2 text-success bg-success/10 px-4 py-3 rounded-xl">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">Completed today!</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Clock className="w-4 h-4" />
                  <span>Resets at midnight</span>
                </div>
              )}

              <div className="mt-6 pt-6 border-t border-border/50">
                <Link
                  to="/profile"
                  className="flex items-center gap-2 text-sm text-primary hover:underline"
                >
                  View your stats
                  <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </GlassCard>
          </motion.div>

          {/* Editor */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:col-span-2"
          >
            <GlassCard className="p-1 overflow-hidden">
              {/* Editor Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-border/50">
                <span className="text-sm font-mono text-muted-foreground">
                  challenge.{challenge.language === "python" ? "py" : "js"}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleRun}
                    disabled={isRunning}
                    className="glass-button px-4 py-1.5 rounded-lg text-sm font-medium flex items-center gap-2 disabled:opacity-50"
                  >
                    <Play className="w-3.5 h-3.5" />
                    Test
                  </button>
                  {!isCompleted && (
                    <button
                      onClick={handleSubmit}
                      disabled={isRunning}
                      className="glow-button px-4 py-1.5 rounded-lg text-primary-foreground text-sm font-medium flex items-center gap-2 disabled:opacity-50"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Submit
                    </button>
                  )}
                </div>
              </div>

              {/* Monaco Editor */}
              <div className="h-[350px]">
                <Editor
                  height="100%"
                  language={challenge.monacoLanguage}
                  value={code}
                  onChange={(v) => setCode(v || "")}
                  theme="vs-dark"
                  options={{
                    fontSize: 14,
                    fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                    minimap: { enabled: false },
                    padding: { top: 16, bottom: 16 },
                    scrollBeyondLastLine: false,
                    lineNumbers: "on",
                    automaticLayout: true,
                    lineHeight: 22,
                  }}
                />
              </div>

              {/* Output */}
              {(result || error) && (
                <div className="border-t border-border/50 p-4">
                  <div className="text-xs text-muted-foreground mb-2 uppercase tracking-wide">Output</div>
                  {result?.stdout && (
                    <pre className="font-mono text-sm text-success">{result.stdout}</pre>
                  )}
                  {(result?.stderr || error) && (
                    <pre className="font-mono text-sm text-destructive">
                      {result?.stderr || error}
                    </pre>
                  )}
                </div>
              )}
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
