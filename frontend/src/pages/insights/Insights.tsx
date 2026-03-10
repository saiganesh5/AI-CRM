import React from 'react';
import { 
  BrainCircuit, 
  TrendingUp, 
  Target, 
  Zap, 
  AlertCircle,
  ArrowRight,
  Sparkles,
  BarChart,
  PieChart,
  LineChart,
  ChevronRight
} from 'lucide-react';
import { api } from '@/lib/api';
import { Deal } from '@/types';
import { cn } from '@/lib/utils';

const Insights: React.FC = () => {
  const [deals, setDeals] = React.useState<Deal[]>([]);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    api.getDeals().then(data => {
      setDeals(data);
      setIsLoading(false);
    }).catch(console.error);
  }, []);

  const totalValue = deals.reduce((sum, d) => sum + d.value, 0);


  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">AI Insights & Forecasting</h2>
        <p className="text-muted-foreground mt-1">Predictive analysis based on historical patterns and current engagement.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold flex items-center gap-2">
                <Target className="w-5 h-5 text-primary" />
                Predictive Win Probability
              </h3>
              <select className="bg-secondary/50 border border-border rounded-lg text-xs font-medium px-2 py-1 outline-none">
                <option>This Quarter</option>
                <option>Next Quarter</option>
              </select>
            </div>
            
            <div className="space-y-6">
              {isLoading ? (
                <div className="py-8 text-center text-muted-foreground text-sm">Loading predictive insights...</div>
              ) : deals.map(deal => (
                <div key={deal.id} className="group">
                  <div className="flex justify-between items-end mb-2">
                    <div>
                      <p className="text-sm font-bold group-hover:text-primary transition-colors">{deal.name}</p>
                      <p className="text-xs text-muted-foreground">Current Stage: {deal.stage}</p>
                    </div>
                    <div className="text-right">
                      <span className={cn(
                        "text-lg font-bold",
                        deal.momentumScore > 70 ? "text-green-600" : "text-amber-600"
                      )}>
                        {deal.momentumScore}%
                      </span>
                      <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">AI Win Prob.</p>
                    </div>
                  </div>
                  <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
                    <div 
                      className={cn(
                        "h-full rounded-full transition-all duration-1000",
                        deal.momentumScore > 70 ? "bg-green-500" : "bg-amber-500"
                      )}
                      style={{ width: `${deal.momentumScore}%` }}
                    />
                  </div>
                  <div className="mt-3 flex gap-4">
                    <div className="flex-1 bg-secondary/30 p-2 rounded-lg border border-border/50">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Key Driver</p>
                      <p className="text-[11px] font-medium leading-tight">High engagement from VP Ops (Sarah Chen)</p>
                    </div>
                    <div className="flex-1 bg-secondary/30 p-2 rounded-lg border border-border/50">
                      <p className="text-[10px] font-bold text-muted-foreground uppercase mb-1">Risk Factor</p>
                      <p className="text-[11px] font-medium leading-tight text-amber-700">Missing IT Director approval</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                <PieChart className="w-4 h-4 text-primary" />
                Pipeline Composition
              </h3>
              <div className="h-40 flex items-center justify-center relative">
                <div className="w-32 h-32 rounded-full border-[12px] border-primary border-r-indigo-500 border-b-green-500 border-l-amber-500 transform -rotate-45" />
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-xl font-bold">${(totalValue / 1000000).toFixed(1)}M</span>
                  <span className="text-[10px] text-muted-foreground uppercase font-bold">Total</span>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2">
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <div className="w-2 h-2 rounded-full bg-primary" /> Discovery (25%)
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <div className="w-2 h-2 rounded-full bg-indigo-500" /> Demo (30%)
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <div className="w-2 h-2 rounded-full bg-green-500" /> Proposal (35%)
                </div>
                <div className="flex items-center gap-2 text-[10px] font-bold">
                  <div className="w-2 h-2 rounded-full bg-amber-500" /> Negot. (10%)
                </div>
              </div>
            </div>
            
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                <LineChart className="w-4 h-4 text-primary" />
                Velocity Trend
              </h3>
              <div className="h-40 flex items-end justify-between gap-2 pb-2 border-b border-border">
                {[30, 45, 40, 60, 55, 80, 70, 95].map((h, i) => (
                  <div key={i} className="flex-1 bg-primary/20 hover:bg-primary/40 rounded-t-sm transition-all" style={{ height: `${h}%` }} />
                ))}
              </div>
              <div className="flex justify-between mt-2 text-[10px] font-bold text-muted-foreground">
                <span>JAN</span>
                <span>APR</span>
                <span>JUL</span>
                <span>OCT</span>
              </div>
              <p className="mt-4 text-[11px] text-muted-foreground leading-relaxed italic">
                Average sales cycle has decreased by <span className="text-green-600 font-bold">12 days</span> compared to last quarter.
              </p>
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-foreground text-background rounded-2xl p-6 relative overflow-hidden group">
            <Zap className="absolute -right-4 -bottom-4 w-32 h-32 text-background/10 group-hover:scale-110 transition-transform duration-500" />
            <div className="relative z-10">
              <h3 className="text-lg font-bold flex items-center gap-2 mb-4">
                <Sparkles className="w-5 h-5 text-primary" />
                Coaching Corner
              </h3>
              <div className="space-y-4">
                <div className="p-3 bg-background/10 rounded-xl border border-background/20">
                  <p className="text-xs font-bold mb-1">Focus on Acme Corp</p>
                  <p className="text-xs text-background/80 leading-relaxed">
                    You have 3 days until the proposed close date. Sarah Chen hasn't opened your last email. Try a phone follow-up.
                  </p>
                </div>
                <div className="p-3 bg-background/10 rounded-xl border border-background/20">
                  <p className="text-xs font-bold mb-1">Stakeholder Gap</p>
                  <p className="text-xs text-background/80 leading-relaxed">
                    80% of won deals in "Cloud Infrastructure" involved an IT Director earlier in the process. Ask Sarah for an intro to John Doe.
                  </p>
                </div>
              </div>
              <button className="w-full mt-6 py-2 bg-primary text-primary-foreground rounded-lg font-bold text-xs flex items-center justify-center gap-2">
                Generate Strategy <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </section>

          <section className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold flex items-center justify-between mb-4">
              Historical Accuracy
              <TrendingUp className="w-4 h-4 text-muted-foreground" />
            </h3>
            <div className="text-center py-6">
              <div className="text-4xl font-black text-primary mb-1">±4.2%</div>
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Forecast Variance</p>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">AI Predicted</span>
                <span className="font-bold">$420,000</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-muted-foreground">Actual Result</span>
                <span className="font-bold">$438,500</span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Insights;
