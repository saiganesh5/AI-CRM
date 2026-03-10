import React, { useState } from 'react';
import { 
  Video, 
  Calendar, 
  Clock, 
  Users, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight,
  Play,
  FileText,
  ChevronRight,
  Activity,
  TrendingUp
} from 'lucide-react';
import { api } from '@/lib/api';
import { Interaction } from '@/types';
import { cn } from '@/lib/utils';

const Meetings: React.FC = () => {
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'summary' | 'transcript'>('summary');

  React.useEffect(() => {
    api.getInteractions().then(data => {
      setInteractions(data);
      setIsLoading(false);
    }).catch(console.error);
  }, []);

  if (isLoading) return <div className="p-8 text-center text-muted-foreground">Loading meeting intel...</div>;
  if (!interactions.length) return <div className="p-8 text-center text-muted-foreground">No meetings found.</div>;

  const meeting = interactions[0];


  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Meeting Intel</h2>
          <p className="text-muted-foreground text-sm">AI-analyzed sales calls and action items.</p>
        </div>
        <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm">
          <Calendar className="w-4 h-4" />
          Schedule Follow-up
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-2xl overflow-hidden">
            <div className="aspect-video bg-secondary relative group cursor-pointer">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 bg-primary/90 text-primary-foreground rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-current ml-1" />
                </div>
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white text-xs font-medium bg-black/40 p-2 rounded backdrop-blur-sm">
                <span>00:00 / 45:32</span>
                <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-primary" /> AI Transcription Active</span>
              </div>
            </div>
            
            <div className="p-6">
              <div className="flex items-center gap-2 mb-2">
                <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
                  Enterprise Demo
                </span>
                <span className="text-xs text-muted-foreground">Recorded Mar 8, 2024</span>
              </div>
              <h3 className="text-xl font-bold mb-4">Acme Corp - Q3 Expansion Discovery Call</h3>
              
              <div className="flex border-b border-border mb-6">
                <button 
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-[2px]",
                    activeTab === 'summary' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setActiveTab('summary')}
                >
                  AI Summary
                </button>
                <button 
                  className={cn(
                    "px-4 py-2 text-sm font-medium transition-colors border-b-2 -mb-[2px]",
                    activeTab === 'transcript' ? "border-primary text-primary" : "border-transparent text-muted-foreground hover:text-foreground"
                  )}
                  onClick={() => setActiveTab('transcript')}
                >
                  Transcript
                </button>
              </div>

              {activeTab === 'summary' ? (
                <div className="space-y-6">
                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-4">
                    <h4 className="text-sm font-bold text-primary flex items-center gap-2 mb-2">
                      <Sparkles className="w-4 h-4" />
                      Executive Takeaway
                    </h4>
                    <p className="text-sm leading-relaxed text-foreground/90">
                      The prospect is focused on <span className="font-semibold">edge latency</span> for their new APAC regions. Sarah Chen explicitly mentioned that current solutions are failing at scale. 
                      They have a budget approved for Q4 but need performance validation by end of month.
                    </p>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                        <Activity className="w-4 h-4 text-primary" />
                        Key Topics
                      </h4>
                      <ul className="space-y-2">
                        {['Pricing & Licensing', 'Global Reach', 'Security Compliance', 'Implementation Timeline'].map(t => (
                          <li key={t} className="flex items-center gap-2 text-sm text-muted-foreground">
                            <ChevronRight className="w-3 h-3 text-primary" /> {t}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h4 className="text-sm font-bold mb-3 flex items-center gap-2">
                        <TrendingUp className="w-4 h-4 text-green-600" />
                        Sentiment Analysis
                      </h4>
                      <div className="space-y-3">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium">Positive</span>
                          <span className="text-green-600 font-bold">82%</span>
                        </div>
                        <div className="w-full bg-secondary h-1.5 rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full w-[82%]" />
                        </div>
                        <p className="text-[10px] text-muted-foreground">
                          Strongest engagement during the "Security & Compliance" section.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-primary">02:15 - Alex Rivers</p>
                    <p className="text-sm text-muted-foreground">So Sarah, tell me more about the specific challenges you're facing with the current infrastructure in Singapore?</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-indigo-600">02:40 - Sarah Chen</p>
                    <p className="text-sm text-foreground bg-secondary/30 p-2 rounded-lg">Our main issue is the 200ms round-trip latency. It's killing the user experience for our mobile gamers in that region. We need something under 50ms.</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold text-primary">03:12 - Alex Rivers</p>
                    <p className="text-sm text-muted-foreground">That's exactly what our edge module was built for. We typically see 30-40ms in that specific Singapore cluster.</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <section className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold flex items-center justify-between mb-4">
              Extracted Action Items
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px]">2 New</span>
            </h3>
            <div className="space-y-4">
              {meeting.actionItems?.map((item, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-secondary/20 rounded-xl group hover:bg-secondary/40 transition-colors">
                  <button className="mt-0.5 w-5 h-5 rounded border border-border flex items-center justify-center hover:border-primary">
                    <CheckCircle2 className="w-3.5 h-3.5 text-transparent group-hover:text-muted-foreground" />
                  </button>
                  <div className="flex-1">
                    <p className="text-sm font-medium leading-snug">{item}</p>
                    <p className="text-[10px] text-muted-foreground mt-1">Due Mar 12 • Assigned to Alex</p>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 text-xs font-bold text-primary border border-dashed border-primary/20 rounded-lg hover:bg-primary/5 transition-all">
                Add Custom Task
              </button>
            </div>
          </section>

          <section className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-4">Participants</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">SC</div>
                  <div>
                    <p className="text-xs font-semibold">Sarah Chen</p>
                    <p className="text-[10px] text-muted-foreground">VP Operations @ Acme</p>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-green-500" title="Highly Engaged" />
              </div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-xs">JD</div>
                  <div>
                    <p className="text-xs font-semibold">John Doe</p>
                    <p className="text-[10px] text-muted-foreground">IT Director @ Acme</p>
                  </div>
                </div>
                <div className="w-2 h-2 rounded-full bg-amber-500" title="Moderate Engagement" />
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Meetings;
