import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";
import { Link } from "react-router-dom";

interface LanguageCardProps {
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
  path: string;
  index: number;
}

export function LanguageCard({ name, description, icon: Icon, color, path, index }: LanguageCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link to={path}>
        <div className="group glass-card rounded-2xl p-6 hover:border-primary/30 transition-all duration-300 hover-lift">
          <div className="flex items-start gap-4">
            <div 
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: `${color}15` }}
            >
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
                {name}
              </h3>
              <p className="text-sm text-muted-foreground line-clamp-2">
                {description}
              </p>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
            <div className="w-2 h-2 rounded-full bg-success animate-pulse" />
            Ready to run
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
