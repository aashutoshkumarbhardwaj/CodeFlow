import { motion } from "framer-motion";
import {
  Trophy, Flame, Zap, Target, Star, Award,
  Code2, Calendar, TrendingUp, Medal,
} from "lucide-react";
import { GlassCard } from "@/components/GlassCard";
import { useGamification, getXpForNextLevel, ACHIEVEMENTS } from "@/contexts/GamificationContext";
import { Progress } from "@/components/ui/progress";

// Mock leaderboard data
const leaderboard = [
  { rank: 1, name: "AlgoMaster", xp: 12500, streak: 45, avatar: "🧑‍💻" },
  { rank: 2, name: "CodeNinja", xp: 9800, streak: 32, avatar: "🥷" },
  { rank: 3, name: "ByteWizard", xp: 8200, streak: 28, avatar: "🧙" },
  { rank: 4, name: "DevStorm", xp: 6500, streak: 21, avatar: "⚡" },
  { rank: 5, name: "BugSlayer", xp: 5100, streak: 15, avatar: "🗡️" },
  { rank: 6, name: "PixelPusher", xp: 4300, streak: 12, avatar: "🎨" },
  { rank: 7, name: "ScriptKid", xp: 3200, streak: 9, avatar: "👶" },
  { rank: 8, name: "DataDiver", xp: 2800, streak: 7, avatar: "🤿" },
];

export default function Profile() {
  const { state, xpInfo } = useGamification();

  const unlockedIds = new Set(state.achievements.map((a) => a.id));

  return (
    <div className="min-h-screen pt-24 pb-12 px-6">
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 dot-pattern pointer-events-none opacity-30" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <GlassCard className="p-8" glow>
            <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
              {/* Avatar */}
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center text-3xl">
                👨‍💻
              </div>

              {/* Info */}
              <div className="flex-1">
                <h1 className="text-2xl font-bold mb-1">Developer</h1>
                <p className="text-muted-foreground text-sm mb-3">
                  Level {state.level} • {state.totalRuns} code runs • {state.totalLanguages.length} languages
                </p>

                {/* XP Bar */}
                <div className="max-w-md">
                  <div className="flex items-center justify-between text-xs text-muted-foreground mb-1">
                    <span>Level {state.level}</span>
                    <span>{xpInfo.current} / {xpInfo.required} XP</span>
                  </div>
                  <Progress value={xpInfo.progress * 100} className="h-2" />
                </div>
              </div>

              {/* Quick Stats */}
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-primary">{state.xp}</div>
                  <div className="text-xs text-muted-foreground">Total XP</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-warning">{state.streak}</div>
                  <div className="text-xs text-muted-foreground">Day Streak</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-success">{state.achievements.length}</div>
                  <div className="text-xs text-muted-foreground">Badges</div>
                </div>
              </div>
            </div>
          </GlassCard>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Stats Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-2 space-y-6"
          >
            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: Zap, label: "Total XP", value: state.xp, color: "text-primary" },
                { icon: Flame, label: "Streak", value: `${state.streak} days`, color: "text-warning" },
                { icon: Code2, label: "Runs", value: state.totalRuns, color: "text-success" },
                { icon: Target, label: "Languages", value: state.totalLanguages.length, color: "text-accent" },
              ].map((stat, i) => (
                <GlassCard key={stat.label} className="p-4 text-center">
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-xl font-bold">{stat.value}</div>
                  <div className="text-xs text-muted-foreground">{stat.label}</div>
                </GlassCard>
              ))}
            </div>

            {/* Achievements */}
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Award className="w-5 h-5 text-primary" />
                <h2 className="text-lg font-bold">Achievements</h2>
                <span className="ml-auto text-sm text-muted-foreground">
                  {state.achievements.length}/{ACHIEVEMENTS.length}
                </span>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {ACHIEVEMENTS.map((achievement) => {
                  const unlocked = unlockedIds.has(achievement.id);
                  return (
                    <div
                      key={achievement.id}
                      className={`p-3 rounded-xl border transition-all ${
                        unlocked
                          ? "border-primary/30 bg-primary/5"
                          : "border-border/50 opacity-40"
                      }`}
                    >
                      <div className="text-2xl mb-1">{achievement.icon}</div>
                      <div className="text-sm font-medium">{achievement.name}</div>
                      <div className="text-xs text-muted-foreground">{achievement.description}</div>
                    </div>
                  );
                })}
              </div>
            </GlassCard>

            {/* Languages Used */}
            {state.totalLanguages.length > 0 && (
              <GlassCard className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold">Languages Used</h2>
                </div>
                <div className="flex flex-wrap gap-2">
                  {state.totalLanguages.map((lang) => (
                    <span
                      key={lang}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium bg-primary/10 text-primary border border-primary/20"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </GlassCard>
            )}
          </motion.div>

          {/* Leaderboard */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <GlassCard className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Trophy className="w-5 h-5 text-warning" />
                <h2 className="text-lg font-bold">Leaderboard</h2>
              </div>

              <div className="space-y-2">
                {leaderboard.map((player) => (
                  <div
                    key={player.rank}
                    className={`flex items-center gap-3 p-3 rounded-xl transition-colors ${
                      player.rank <= 3 ? "bg-warning/5 border border-warning/10" : "hover:bg-muted/50"
                    }`}
                  >
                    <span className={`w-6 text-center font-bold text-sm ${
                      player.rank === 1 ? "text-warning" : player.rank === 2 ? "text-muted-foreground" : player.rank === 3 ? "text-orange-400" : "text-muted-foreground"
                    }`}>
                      {player.rank <= 3 ? <Medal className="w-4 h-4 inline" /> : `#${player.rank}`}
                    </span>
                    <span className="text-lg">{player.avatar}</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium truncate">{player.name}</div>
                      <div className="text-xs text-muted-foreground">{player.xp.toLocaleString()} XP</div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-warning">
                      <Flame className="w-3 h-3" />
                      {player.streak}
                    </div>
                  </div>
                ))}

                {/* Your position */}
                <div className="mt-4 pt-4 border-t border-border/50">
                  <div className="flex items-center gap-3 p-3 rounded-xl bg-primary/5 border border-primary/20">
                    <span className="w-6 text-center font-bold text-sm text-muted-foreground">—</span>
                    <span className="text-lg">👨‍💻</span>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-medium">You</div>
                      <div className="text-xs text-muted-foreground">{state.xp.toLocaleString()} XP</div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-warning">
                      <Flame className="w-3 h-3" />
                      {state.streak}
                    </div>
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
