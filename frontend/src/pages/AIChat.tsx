import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Send, 
  Brain, 
  Sparkles, 
  Clock, 
  CheckCircle2,
  HelpCircle,
  BookOpen,
  TrendingUp
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';

interface Message {
  id: string;
  type: 'user' | 'agent';
  agent?: string;
  content: string;
  timestamp: Date;
}

interface LearningMemory {
  topic: string;
  mastery: number;
  lastInteraction: Date;
}

const mockResponses = {
  initial: {
    agent: 'Learning Diagnosis Agent',
    content: "I see you're interested in learning about this topic. Let me assess your current understanding. What do you already know about this subject?",
  },
  followUp: {
    agent: 'Concept Explanation Agent',
    content: "Based on your response, I can see you have a foundational understanding. Let me build on that with a clear explanation...",
  },
  question: {
    agent: 'Socratic Questioning Agent',
    content: "Now, let me ask you a question to deepen your understanding: Why do you think this concept works the way it does?",
  },
};

const suggestedTopics = [
  "How does machine learning work?",
  "Explain quantum computing basics",
  "What is neural network architecture?",
  "Help me understand recursion",
];

const AIChat = () => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [currentAgent, setCurrentAgent] = useState<string | null>(null);
  const [mastery, setMastery] = useState(0);
  const [learningMemory, setLearningMemory] = useState<LearningMemory[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const simulateAgentResponse = async (userMessage: string) => {
    setIsTyping(true);
    
    // Simulate thinking time
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Determine which response to use based on conversation state
    let response;
    if (messages.length === 0) {
      response = mockResponses.initial;
      setCurrentAgent('Diagnosis');
    } else if (messages.length < 4) {
      response = mockResponses.followUp;
      setCurrentAgent('Explanation');
    } else {
      response = mockResponses.question;
      setCurrentAgent('Socratic');
    }
    
    setIsTyping(false);
    
    // Add agent response
    setMessages(prev => [...prev, {
      id: Date.now().toString(),
      type: 'agent',
      agent: response.agent,
      content: response.content,
      timestamp: new Date(),
    }]);
    
    // Update mastery
    setMastery(prev => Math.min(100, prev + 15));
    
    // Update learning memory
    const topic = userMessage.split(' ').slice(0, 3).join(' ');
    setLearningMemory(prev => {
      const existing = prev.find(m => m.topic === topic);
      if (existing) {
        return prev.map(m => m.topic === topic 
          ? { ...m, mastery: Math.min(100, m.mastery + 10), lastInteraction: new Date() }
          : m
        );
      }
      return [...prev, { topic, mastery: 25, lastInteraction: new Date() }];
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    
    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: input,
      timestamp: new Date(),
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    await simulateAgentResponse(input);
  };

  const handleSuggestedTopic = (topic: string) => {
    setInput(topic);
  };

  return (
    <div className="min-h-screen py-20 px-4 sm:px-6">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Main Chat Area */}
          <div className="lg:col-span-3">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card h-[600px] flex flex-col"
            >
              {/* Header */}
              <div className="p-4 border-b border-border flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Brain className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h2 className="font-display font-semibold">Agentic Learning Chat</h2>
                    <p className="text-xs text-muted-foreground">
                      {currentAgent ? `Active: ${currentAgent} Agent` : 'Ready to learn'}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-muted-foreground">Mastery</span>
                  <div className="w-24">
                    <Progress value={mastery} className="h-2" />
                  </div>
                  <span className="text-xs font-medium text-primary">{mastery}%</span>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 && (
                  <div className="h-full flex flex-col items-center justify-center text-center">
                    <Sparkles className="w-12 h-12 text-primary/30 mb-4" />
                    <h3 className="font-display text-lg font-medium mb-2">Start Your Learning Journey</h3>
                    <p className="text-sm text-muted-foreground mb-6 max-w-md">
                      Ask me what you want to learn, and I'll adapt my teaching to your understanding level.
                    </p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {suggestedTopics.map((topic) => (
                        <Button
                          key={topic}
                          variant="outline"
                          size="sm"
                          onClick={() => handleSuggestedTopic(topic)}
                          className="text-xs"
                        >
                          {topic}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                <AnimatePresence>
                  {messages.map((message) => (
                    <motion.div
                      key={message.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] p-4 rounded-2xl ${
                          message.type === 'user'
                            ? 'bg-primary text-primary-foreground rounded-br-md'
                            : 'glass-card rounded-bl-md'
                        }`}
                      >
                        {message.agent && (
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-5 h-5 rounded bg-primary/20 flex items-center justify-center">
                              <Brain className="w-3 h-3 text-primary" />
                            </div>
                            <span className="text-xs font-medium text-primary">{message.agent}</span>
                          </div>
                        )}
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="flex items-center gap-2 text-muted-foreground"
                  >
                    <div className="glass-card px-4 py-3 rounded-2xl rounded-bl-md">
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                        <motion.div
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
                          className="w-2 h-2 rounded-full bg-primary"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Input */}
              <form onSubmit={handleSubmit} className="p-4 border-t border-border">
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="What would you like to learn today?"
                    className="flex-1 px-4 py-3 rounded-xl bg-secondary/50 border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
                  />
                  <Button type="submit" size="icon" className="w-12 h-12 rounded-xl">
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Active Agents */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card p-4"
            >
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                Active Agents
              </h3>
              <div className="space-y-3">
                {[
                  { name: 'Diagnosis', icon: HelpCircle, active: currentAgent === 'Diagnosis' },
                  { name: 'Explanation', icon: BookOpen, active: currentAgent === 'Explanation' },
                  { name: 'Socratic', icon: HelpCircle, active: currentAgent === 'Socratic' },
                  { name: 'Memory', icon: Brain, active: messages.length > 0 },
                  { name: 'Adaptation', icon: TrendingUp, active: mastery > 0 },
                ].map((agent) => (
                  <div
                    key={agent.name}
                    className={`flex items-center gap-3 p-2 rounded-lg transition-colors ${
                      agent.active ? 'bg-primary/10' : ''
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                      agent.active ? 'bg-primary/20 text-primary' : 'bg-muted text-muted-foreground'
                    }`}>
                      <agent.icon className="w-4 h-4" />
                    </div>
                    <span className={`text-sm ${agent.active ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>
                      {agent.name}
                    </span>
                    {agent.active && (
                      <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="ml-auto"
                      >
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                      </motion.div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Learning Memory */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="glass-card p-4"
            >
              <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary" />
                Learning Memory
              </h3>
              {learningMemory.length === 0 ? (
                <p className="text-sm text-muted-foreground text-center py-4">
                  Your learning journey will be remembered here
                </p>
              ) : (
                <div className="space-y-3">
                  {learningMemory.slice(-5).map((memory, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="p-3 rounded-lg bg-secondary/50"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium truncate max-w-[150px]">
                          {memory.topic}
                        </span>
                        <span className="text-xs text-muted-foreground">
                          {memory.mastery}%
                        </span>
                      </div>
                      <Progress value={memory.mastery} className="h-1" />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;
