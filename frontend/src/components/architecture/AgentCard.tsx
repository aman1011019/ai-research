import { motion } from 'framer-motion';
import { LucideIcon } from 'lucide-react';

interface AgentCardProps {
  icon: LucideIcon;
  title: string;
  role: string;
  responsibility: string;
  interaction: string;
  index: number;
  color: string;
}

export const AgentCard = ({ icon: Icon, title, role, responsibility, interaction, index, color }: AgentCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className="glass-card-hover p-6 flex flex-col h-full"
    >
      {/* Icon */}
      <motion.div
        whileHover={{ scale: 1.1, rotate: 5 }}
        transition={{ duration: 0.2 }}
        className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${color}`}
      >
        <Icon className="w-6 h-6" />
      </motion.div>

      {/* Title */}
      <h3 className="font-display text-lg font-semibold text-foreground mb-2">
        {title}
      </h3>

      {/* Role */}
      <div className="mb-4">
        <span className="text-xs font-medium text-primary uppercase tracking-wider">Role</span>
        <p className="text-sm text-muted-foreground mt-1">{role}</p>
      </div>

      {/* Responsibility */}
      <div className="mb-4 flex-1">
        <span className="text-xs font-medium text-primary uppercase tracking-wider">Responsibility</span>
        <p className="text-sm text-muted-foreground mt-1">{responsibility}</p>
      </div>

      {/* Interaction */}
      <div className="pt-4 border-t border-border">
        <span className="text-xs font-medium text-accent uppercase tracking-wider">Interactions</span>
        <p className="text-xs text-muted-foreground mt-1">{interaction}</p>
      </div>
    </motion.div>
  );
};
