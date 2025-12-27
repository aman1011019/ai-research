import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  BookOpen, 
  HelpCircle, 
  Brain, 
  Settings2,
  Sparkles
} from 'lucide-react';
import { AgentCard } from '@/components/architecture/AgentCard';
import { AgentConnections } from '@/components/architecture/AgentConnections';

const agents = [
  {
    icon: Stethoscope,
    title: 'Learning Diagnosis Agent',
    role: 'Knowledge Gap Identifier',
    responsibility: 'Analyzes learner responses to identify gaps in understanding, misconceptions, and knowledge blind spots. Continuously assesses comprehension levels.',
    interaction: 'Triggers Concept Explanation Agent when gaps detected. Reports to Memory Agent.',
    color: 'bg-blue-500/10 text-blue-500',
  },
  {
    icon: BookOpen,
    title: 'Concept Explanation Agent',
    role: 'Dynamic Content Generator',
    responsibility: 'Generates personalized explanations adapted to the learner\'s level. Uses analogies, examples, and multiple modalities to convey concepts.',
    interaction: 'Receives triggers from Diagnosis Agent. Works with Adaptation Strategy Agent.',
    color: 'bg-emerald-500/10 text-emerald-500',
  },
  {
    icon: HelpCircle,
    title: 'Socratic Questioning Agent',
    role: 'Critical Thinking Facilitator',
    responsibility: 'Employs the Socratic method to guide learners toward answers through strategic questioning rather than direct answers.',
    interaction: 'Engaged after initial explanation. Coordinates with all agents.',
    color: 'bg-amber-500/10 text-amber-500',
  },
  {
    icon: Brain,
    title: 'Memory & Progress Agent',
    role: 'Learning State Manager',
    responsibility: 'Maintains persistent memory of learner progress, past interactions, mastered concepts, and learning patterns over time.',
    interaction: 'Central hub. All agents read/write to memory state.',
    color: 'bg-purple-500/10 text-purple-500',
  },
  {
    icon: Settings2,
    title: 'Adaptation Strategy Agent',
    role: 'Learning Path Optimizer',
    responsibility: 'Dynamically adjusts teaching strategies, pacing, and content difficulty based on real-time feedback and historical performance.',
    interaction: 'Receives data from all agents. Orchestrates learning flow.',
    color: 'bg-rose-500/10 text-rose-500',
  },
];

const connections = [
  { from: 0, to: 1 },
  { from: 0, to: 3 },
  { from: 1, to: 2 },
  { from: 1, to: 4 },
  { from: 2, to: 3 },
  { from: 3, to: 4 },
  { from: 4, to: 0 },
];

const Architecture = () => {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Multi-Agent Architecture</span>
          </div>
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Agentic Learning <span className="text-gradient">Intelligence</span>
          </h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            A coordinated system of specialized AI agents working together to create 
            a truly adaptive and intelligent learning experience.
          </p>
        </motion.div>

        {/* Agent Grid with Connections */}
        <div className="relative">
          <AgentConnections connections={connections} />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 relative z-10">
            {agents.map((agent, index) => (
              <AgentCard
                key={agent.title}
                {...agent}
                index={index}
              />
            ))}
            
            {/* Central Node Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="glass-card p-6 flex flex-col items-center justify-center text-center bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20"
            >
              <motion.div
                animate={{ 
                  boxShadow: [
                    '0 0 20px hsl(var(--primary) / 0.3)',
                    '0 0 40px hsl(var(--primary) / 0.5)',
                    '0 0 20px hsl(var(--primary) / 0.3)',
                  ]
                }}
                transition={{ duration: 3, repeat: Infinity }}
                className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4"
              >
                <Sparkles className="w-8 h-8 text-primary" />
              </motion.div>
              <h3 className="font-display text-lg font-semibold mb-2">Orchestration Hub</h3>
              <p className="text-sm text-muted-foreground">
                All agents communicate through this central hub, ensuring coordinated 
                and coherent learning experiences.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-20"
        >
          <h2 className="font-display text-2xl font-semibold text-center mb-8">
            Agent Interaction Flow
          </h2>
          <div className="glass-card p-8 max-w-4xl mx-auto">
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm">
              {['Input', 'Diagnose', 'Explain', 'Question', 'Remember', 'Adapt', 'Output'].map((step, index) => (
                <div key={step} className="flex items-center gap-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    className={`px-4 py-2 rounded-lg font-medium ${
                      index === 0 || index === 6
                        ? 'bg-primary text-primary-foreground'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {step}
                  </motion.div>
                  {index < 6 && (
                    <motion.div
                      initial={{ opacity: 0, scaleX: 0 }}
                      whileInView={{ opacity: 1, scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.2, delay: index * 0.1 + 0.1 }}
                      className="w-8 h-0.5 bg-border hidden sm:block"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Architecture;
