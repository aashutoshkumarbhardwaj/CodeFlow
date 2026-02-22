import { createContext, useContext, useState, useEffect, useCallback, ReactNode } from "react";

// --- Types ---
export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlockedAt?: string;
}

export interface GamificationState {
  xp: number;
  level: number;
  streak: number;
  lastActiveDate: string | null;
  totalRuns: number;
  totalLanguages: string[];
  achievements: Achievement[];
  dailyChallengeCompleted: string | null; // ISO date of last completed daily
}

const ACHIEVEMENTS: Achievement[] = [
  { id: "first_run", name: "Hello World", description: "Run your first code", icon: "🚀" },
  { id: "streak_3", name: "On Fire", description: "3-day coding streak", icon: "🔥" },
  { id: "streak_7", name: "Week Warrior", description: "7-day coding streak", icon: "⚡" },
  { id: "streak_30", name: "Monthly Machine", description: "30-day coding streak", icon: "🏆" },
  { id: "polyglot_3", name: "Polyglot", description: "Code in 3 different languages", icon: "🌍" },
  { id: "polyglot_5", name: "Linguist", description: "Code in 5 different languages", icon: "🗣️" },
  { id: "polyglot_10", name: "Tower of Babel", description: "Code in 10 different languages", icon: "🏗️" },
  { id: "runs_10", name: "Getting Started", description: "Run code 10 times", icon: "🎯" },
  { id: "runs_50", name: "Power User", description: "Run code 50 times", icon: "💪" },
  { id: "runs_100", name: "Centurion", description: "Run code 100 times", icon: "🏅" },
  { id: "runs_500", name: "Code Machine", description: "Run code 500 times", icon: "🤖" },
  { id: "daily_first", name: "Daily Warrior", description: "Complete your first daily challenge", icon: "📅" },
  { id: "daily_5", name: "Dedicated", description: "Complete 5 daily challenges", icon: "🎖️" },
  { id: "level_5", name: "Rising Star", description: "Reach level 5", icon: "⭐" },
  { id: "level_10", name: "Expert", description: "Reach level 10", icon: "🌟" },
  { id: "level_20", name: "Master", description: "Reach level 20", icon: "👑" },
];

const XP_PER_RUN = 10;
const XP_PER_DAILY = 50;
const STREAK_BONUS_XP = 5;

function getLevel(xp: number): number {
  // Each level requires progressively more XP: level N needs N*100 total XP
  let level = 1;
  let required = 100;
  let accumulated = 0;
  while (accumulated + required <= xp) {
    accumulated += required;
    level++;
    required = level * 100;
  }
  return level;
}

export function getXpForNextLevel(xp: number): { current: number; required: number; progress: number } {
  let level = 1;
  let required = 100;
  let accumulated = 0;
  while (accumulated + required <= xp) {
    accumulated += required;
    level++;
    required = level * 100;
  }
  const current = xp - accumulated;
  return { current, required, progress: current / required };
}

const STORAGE_KEY = "codeflow_gamification";

function loadState(): GamificationState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch {}
  return {
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: null,
    totalRuns: 0,
    totalLanguages: [],
    achievements: [],
    dailyChallengeCompleted: null,
  };
}

function saveState(state: GamificationState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function getToday(): string {
  return new Date().toISOString().split("T")[0];
}

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split("T")[0];
}

// --- Context ---
interface GamificationContextType {
  state: GamificationState;
  addRun: (language: string) => Achievement[];
  completeDailyChallenge: () => Achievement[];
  xpInfo: ReturnType<typeof getXpForNextLevel>;
}

const GamificationContext = createContext<GamificationContextType | null>(null);

export function GamificationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<GamificationState>(loadState);

  useEffect(() => {
    saveState(state);
  }, [state]);

  const checkAchievements = useCallback((s: GamificationState): Achievement[] => {
    const newlyUnlocked: Achievement[] = [];
    const unlocked = new Set(s.achievements.map((a) => a.id));

    const checks: [string, boolean][] = [
      ["first_run", s.totalRuns >= 1],
      ["runs_10", s.totalRuns >= 10],
      ["runs_50", s.totalRuns >= 50],
      ["runs_100", s.totalRuns >= 100],
      ["runs_500", s.totalRuns >= 500],
      ["streak_3", s.streak >= 3],
      ["streak_7", s.streak >= 7],
      ["streak_30", s.streak >= 30],
      ["polyglot_3", s.totalLanguages.length >= 3],
      ["polyglot_5", s.totalLanguages.length >= 5],
      ["polyglot_10", s.totalLanguages.length >= 10],
      ["level_5", s.level >= 5],
      ["level_10", s.level >= 10],
      ["level_20", s.level >= 20],
    ];

    for (const [id, condition] of checks) {
      if (condition && !unlocked.has(id)) {
        const def = ACHIEVEMENTS.find((a) => a.id === id);
        if (def) {
          const a = { ...def, unlockedAt: new Date().toISOString() };
          newlyUnlocked.push(a);
          s.achievements.push(a);
        }
      }
    }
    return newlyUnlocked;
  }, []);

  const addRun = useCallback(
    (language: string): Achievement[] => {
      setState((prev) => {
        const today = getToday();
        const yesterday = getYesterday();

        let streak = prev.streak;
        if (prev.lastActiveDate === today) {
          // already active today
        } else if (prev.lastActiveDate === yesterday) {
          streak++;
        } else {
          streak = 1;
        }

        const totalLanguages = prev.totalLanguages.includes(language)
          ? prev.totalLanguages
          : [...prev.totalLanguages, language];

        const xpGain = XP_PER_RUN + (streak > 1 ? STREAK_BONUS_XP * Math.min(streak, 10) : 0);
        const newXp = prev.xp + xpGain;

        const next: GamificationState = {
          ...prev,
          xp: newXp,
          level: getLevel(newXp),
          streak,
          lastActiveDate: today,
          totalRuns: prev.totalRuns + 1,
          totalLanguages,
        };

        const newAchievements = checkAchievements(next);
        return next;
      });
      // Return newly unlocked achievements for toast display
      return [];
    },
    [checkAchievements]
  );

  const completeDailyChallenge = useCallback((): Achievement[] => {
    const today = getToday();
    setState((prev) => {
      if (prev.dailyChallengeCompleted === today) return prev;

      const newXp = prev.xp + XP_PER_DAILY;
      const next: GamificationState = {
        ...prev,
        xp: newXp,
        level: getLevel(newXp),
        dailyChallengeCompleted: today,
      };

      // Check daily achievement
      const unlocked = new Set(next.achievements.map((a) => a.id));
      if (!unlocked.has("daily_first")) {
        const def = ACHIEVEMENTS.find((a) => a.id === "daily_first");
        if (def) next.achievements.push({ ...def, unlockedAt: new Date().toISOString() });
      }

      checkAchievements(next);
      return next;
    });
    return [];
  }, [checkAchievements]);

  const xpInfo = getXpForNextLevel(state.xp);

  return (
    <GamificationContext.Provider value={{ state, addRun, completeDailyChallenge, xpInfo }}>
      {children}
    </GamificationContext.Provider>
  );
}

export function useGamification() {
  const ctx = useContext(GamificationContext);
  if (!ctx) throw new Error("useGamification must be used within GamificationProvider");
  return ctx;
}

export { ACHIEVEMENTS };
