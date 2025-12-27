import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Users, 
  Code, 
  Target, 
  Shield, 
  Lightbulb,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const audiences = [
  {
    icon: GraduationCap,
    title: 'Students',
    description: 'Master complex subjects with personalized explanations that adapt to your learning style and pace.',
  },
  {
    icon: Users,
    title: 'Researchers',
    description: 'Explore cutting-edge AI architectures and contribute to the future of intelligent tutoring systems.',
  },
  {
    icon: Code,
    title: 'Developers',
    description: 'Build upon our open architecture to create domain-specific learning agents for any field.',
  },
];

const visionPoints = [
  {
    icon: Target,
    title: 'Personalized at Scale',
    description: 'Every learner deserves a personal tutor. Our multi-agent system delivers this at scale without compromising quality.',
  },
  {
    icon: Lightbulb,
    title: 'Understanding Over Memorization',
    description: 'We prioritize deep conceptual understanding through the Socratic method, fostering critical thinking skills.',
  },
  {
    icon: Shield,
    title: 'Ethical AI Learning',
    description: 'We commit to transparent, unbiased, and privacy-respecting AI that enhances human potential without replacing human connection.',
  },
];

const About = () => {
  return (
    <div className="min-h-screen py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            About <span className="text-gradient">Agentic Learning</span>
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We're building the future of education through intelligent, adaptive AI systems 
            that understand how humans learn and evolve with each interaction.
          </p>
        </motion.div>

        {/* Who It's For */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-2xl font-semibold text-center mb-10">
            Who This System Is For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {audiences.map((audience, index) => (
              <motion.div
                key={audience.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card-hover p-6 text-center"
              >
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <audience.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-display text-lg font-semibold mb-2">{audience.title}</h3>
                <p className="text-sm text-muted-foreground">{audience.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Why Agentic Learning */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="glass-card p-8 md:p-12">
            <h2 className="font-display text-2xl font-semibold mb-6">
              Why Agentic Learning Matters
            </h2>
            <div className="prose prose-slate dark:prose-invert max-w-none">
              <p className="text-muted-foreground leading-relaxed mb-4">
                Traditional AI assistants respond. Agentic AI <strong className="text-foreground">understands, adapts, and remembers</strong>. 
                This fundamental difference transforms passive information retrieval into active, personalized learning experiences.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Our multi-agent architecture mirrors how effective human tutoring works: diagnosing gaps, 
                explaining concepts in multiple ways, asking probing questions, remembering past interactions, 
                and continuously adapting strategies based on what works for each individual learner.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                This isn't just another chatbot. It's a <strong className="text-foreground">coordinated intelligence system</strong> designed 
                specifically for the nuanced, iterative process of human learning.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Vision */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="font-display text-2xl font-semibold text-center mb-10">
            Our Long-Term Vision
          </h2>
          <div className="space-y-6">
            {visionPoints.map((point, index) => (
              <motion.div
                key={point.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card-hover p-6 flex items-start gap-4"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <point.icon className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-semibold mb-2">{point.title}</h3>
                  <p className="text-muted-foreground">{point.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Ethical AI Statement */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="glass-card p-8 md:p-12 bg-gradient-to-br from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-primary" />
              </div>
              <h2 className="font-display text-2xl font-semibold">
                Our Ethical AI Commitment
              </h2>
            </div>
            <div className="space-y-4 text-muted-foreground">
              <p>
                <strong className="text-foreground">Transparency:</strong> We clearly communicate when you're interacting with AI 
                and explain how our agents make decisions.
              </p>
              <p>
                <strong className="text-foreground">Privacy:</strong> Your learning data belongs to you. We implement strict 
                data protection and give you full control over your information.
              </p>
              <p>
                <strong className="text-foreground">Inclusivity:</strong> Our system is designed to adapt to diverse learning 
                styles, abilities, and backgrounds without bias.
              </p>
              <p>
                <strong className="text-foreground">Human-Centered:</strong> AI should augment human learning, not replace 
                human teachers, mentors, or the value of peer collaboration.
              </p>
            </div>
          </div>
        </motion.section>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h2 className="font-display text-2xl font-semibold mb-4">
            Ready to Experience the Future of Learning?
          </h2>
          <p className="text-muted-foreground mb-8">
            Explore our architecture or try the demo to see agentic learning in action.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button asChild size="lg" className="gap-2">
              <Link to="/chat">
                Try AI Chat
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg">
              <Link to="/architecture">
                View Architecture
              </Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
