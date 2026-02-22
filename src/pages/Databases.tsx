import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Database, Table, Server, Zap } from "lucide-react";
import { GlassCard } from "@/components/GlassCard";

const databases = [
  {
    name: "SQLite",
    description: "Lightweight, serverless database engine. Perfect for learning SQL and prototyping.",
    icon: Database,
    color: "#003B57",
    path: "/databases/sqlite",
    features: ["In-memory execution", "No setup required", "Full SQL support"],
  },
  {
    name: "PostgreSQL",
    description: "Powerful, enterprise-grade open-source relational database system.",
    icon: Server,
    color: "#336791",
    path: "/databases/postgresql",
    features: ["Advanced SQL", "JSON support", "Full-text search"],
  },
  {
    name: "MySQL",
    description: "World's most popular open-source relational database management system.",
    icon: Table,
    color: "#4479A1",
    path: "/databases/mysql",
    features: ["High performance", "Replication", "InnoDB engine"],
  },
];

export default function Databases() {
  return (
    <div className="min-h-screen">
      {/* Background */}
      <div className="fixed inset-0 mesh-gradient pointer-events-none" />
      <div className="fixed inset-0 grid-pattern pointer-events-none opacity-20" />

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
              <Database className="w-4 h-4" />
              SQL Playground
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Database <span className="text-gradient">Engines</span>
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Write and execute SQL queries against real database engines. 
              Learn SQL, prototype schemas, and analyze data.
            </p>
          </motion.div>

          {/* Database Cards */}
          <div className="grid md:grid-cols-3 gap-6">
            {databases.map((db, index) => (
              <motion.div
                key={db.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Link to={db.path}>
                  <GlassCard className="p-8 h-full" hover>
                    <div 
                      className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                      style={{ backgroundColor: `${db.color}15` }}
                    >
                      <db.icon className="w-8 h-8" style={{ color: db.color }} />
                    </div>
                    <h3 className="text-2xl font-semibold mb-2">{db.name}</h3>
                    <p className="text-muted-foreground mb-6">{db.description}</p>
                    <div className="space-y-2">
                      {db.features.map((feature) => (
                        <div key={feature} className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Zap className="w-3 h-3 text-primary" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </GlassCard>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
