import React, { useState } from 'react';
import {
  Mail,
  Send,
  Sparkles,
  Trash2,
  Archive,
  RefreshCcw,
  User,
  MoreVertical,
  Paperclip,
  Languages,
  Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';

const Emails: React.FC = () => {
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  const generateAIResponse = () => {
    setIsGenerating(true);
    // Simulate AI generation
    setTimeout(() => {
      setSubject('Following up: Acme Corp Edge Computing benchmarks');
      setBody(`Hi Sarah,\n\nI'm following up on our meeting from earlier today. You mentioned that edge latency in Singapore is a critical bottleneck for your team.\n\nI've attached our latest performance benchmarks for that specific region. We're seeing average round-trip times of 32ms, which aligns perfectly with your requirement of sub-50ms.\n\nWould you like to schedule a deep dive with our engineering lead next Tuesday?\n\nBest,\nAlex`);
      setIsGenerating(false);
    }, 1500);
  };

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Email Center</h2>
          <p className="text-muted-foreground text-sm">Draft personalized outreach with AI assistance.</p>
        </div>
      </div>

      <div className="flex-1 flex gap-6 overflow-hidden">
        {/* Inbox Sidebar */}
        <div className="w-80 bg-card border border-border rounded-2xl flex flex-col overflow-hidden">
          <div className="p-4 border-b border-border bg-secondary/10 flex items-center justify-between">
            <span className="text-sm font-bold">Inbox</span>
            <span className="text-[10px] bg-primary text-primary-foreground px-1.5 py-0.5 rounded-full">3 New</span>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-border">
            {[
              { from: 'Sarah Chen', subject: 'Edge latency requirements', time: '10:30 AM', preview: 'We need to see the benchmarks before...', active: true },
              { from: 'John Doe', subject: 'Security Review - Acme Corp', time: 'Yesterday', preview: 'Please find the attached questionnaire for our security team.' },
              { from: 'Michael Scott', subject: 'Question about paper quality', time: 'Mar 8', preview: 'Is your digital cloud as white as a fresh sheet of A4?' },
            ].map((msg, idx) => (
              <div key={idx} className={cn(
                "p-4 cursor-pointer hover:bg-secondary/30 transition-colors",
                msg.active && "bg-primary/5 border-l-2 border-primary"
              )}>
                <div className="flex justify-between items-center mb-1">
                  <span className="text-sm font-bold truncate">{msg.from}</span>
                  <span className="text-[10px] text-muted-foreground">{msg.time}</span>
                </div>
                <p className="text-xs font-medium mb-1 truncate">{msg.subject}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{msg.preview}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Composer */}
        <div className="flex-1 bg-card border border-border rounded-2xl flex flex-col overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-secondary flex items-center justify-center">
                <User className="w-4 h-4 text-muted-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">To:</p>
                <p className="text-sm font-medium">Sarah Chen (sarah.chen@acme.com)</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Trash2 className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Archive className="w-4 h-4" /></button>
              <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><MoreVertical className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="flex-1 p-6 space-y-4 flex flex-col">
            <input 
              type="text" 
              placeholder="Subject"
              className="w-full bg-transparent border-none text-lg font-bold outline-none focus:ring-0 placeholder:text-muted-foreground/50"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
            />
            <div className="h-px bg-border" />
            <textarea 
              className="w-full flex-1 bg-transparent border-none resize-none outline-none focus:ring-0 text-sm leading-relaxed"
              placeholder="Write your email here or use AI to draft one..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
            />
          </div>

          <div className="p-4 border-t border-border flex items-center justify-between bg-secondary/10">
            <div className="flex items-center gap-4">
              <button 
                className={cn(
                  "bg-primary text-primary-foreground px-4 py-2 rounded-lg font-bold flex items-center gap-2 text-sm hover:opacity-90 transition-all",
                  isGenerating && "opacity-50 cursor-not-allowed"
                )}
                onClick={generateAIResponse}
                disabled={isGenerating}
              >
                {isGenerating ? (
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                ) : (
                  <Sparkles className="w-4 h-4" />
                )}
                {isGenerating ? "AI is thinking..." : "Write with AI"}
              </button>
              <div className="flex items-center gap-1">
                <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Paperclip className="w-4 h-4" /></button>
                <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Languages className="w-4 h-4" /></button>
                <button className="p-2 hover:bg-secondary rounded-lg text-muted-foreground"><Zap className="w-4 h-4" /></button>
              </div>
            </div>
            <button className="bg-foreground text-background px-6 py-2 rounded-lg font-bold flex items-center gap-2 text-sm hover:opacity-90 transition-all">
              <Send className="w-4 h-4" />
              Send
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emails;
