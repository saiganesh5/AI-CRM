import React, { useState } from 'react';
import { 
  TrendingUp, 
  Users, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight,
  Sparkles,
  Calendar,
  ChevronRight
} from 'lucide-react';
import { api } from '@/lib/api';
import { Deal, Lead } from '@/types';
import { useAuth } from '@/context/AuthContext';

const StatCard = ({ title, value, change, icon: Icon, trend }: any) => (
  <div className="bg-card border border-border rounded-xl p-5 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-primary/10 rounded-lg">
        <Icon className="w-5 h-5 text-primary" />
      </div>
      <div className={`flex items-center gap-1 text-xs font-medium ${trend === 'up' ? 'text-green-600' : 'text-red-600'}`}>
        {trend === 'up' ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
        {change}%
      </div>
    </div>
    <p className="text-sm text-muted-foreground font-medium">{title}</p>
    <h3 className="text-2xl font-bold mt-1">{value}</h3>
  </div>
);

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [deals, setDeals] = useState<Deal[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    Promise.all([
      api.getDeals(),
      api.getLeads()
    ]).then(([dealsData, leadsData]) => {
      setDeals(dealsData);
      setLeads(leadsData);
      setIsLoading(false);
    }).catch(console.error);
  }, []);

  const pipelineValue = deals.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Good morning, {user?.name.split(' ')[0] || 'there'}</h2>
        <p className="text-muted-foreground mt-1">Here's what's happening with your pipeline today.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Revenue" value="$450,200" change="12.5" icon={TrendingUp} trend="up" />
        <StatCard title="Active Leads" value={isLoading ? '-' : leads.length} change="8.2" icon={Users} trend="up" />
        <StatCard title="Pipeline Value" value={isLoading ? '-' : `$${(pipelineValue / 1000000).toFixed(1)}M`} change="3.1" icon={Target} trend="down" />
        <StatCard title="Win Rate" value="24.8%" change="4.3" icon={ArrowUpRight} trend="up" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-card border border-border rounded-xl overflow-hidden">
            <div className="p-5 border-b border-border flex items-center justify-between">
              <h3 className="font-semibold flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-primary" />
                AI Priority Actions
              </h3>
              <button className="text-xs font-medium text-primary hover:underline">View all</button>
            </div>
            <div className="divide-y divide-border">
              {isLoading ? (
                <div className="p-8 text-center text-muted-foreground text-sm">Loading priority actions...</div>
              ) : deals.slice(0, 5).map((deal) => (
                <div key={deal.id} className="p-5 flex items-center justify-between hover:bg-secondary/30 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className={`w-2 h-2 rounded-full ${deal.momentumScore > 70 ? 'bg-green-500' : 'bg-amber-500'}`} />
                    <div>
                      <p className="font-medium text-sm">{deal.name}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{deal.nextBestAction}</p>
                    </div>
                  </div>
                  <button className="p-2 hover:bg-secondary rounded-lg">
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </section>

          <section className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Revenue Forecast</h3>
            <div className="h-64 w-full bg-secondary/20 rounded-lg flex items-end justify-between p-4 gap-2">
              {[40, 60, 45, 80, 55, 90, 75].map((h, i) => (
                <div key={i} className="flex-1 space-y-2">
                  <div 
                    className="w-full bg-primary/20 rounded-t-md hover:bg-primary/40 transition-colors relative group" 
                    style={{ height: `${h}%` }}
                  >
                    <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-popover text-popover-foreground text-[10px] py-1 px-2 rounded border border-border opacity-0 group-hover:opacity-100 transition-opacity">
                      ${(h * 2.5).toFixed(0)}k
                    </div>
                  </div>
                  <p className="text-[10px] text-center text-muted-foreground font-medium">Month {i + 1}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Recent Interactions</h3>
              <Calendar className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              <div className="relative pl-6 pb-4 border-l border-border last:pb-0">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-primary" />
                <p className="text-xs text-muted-foreground">Today, 2:00 PM</p>
                <p className="text-sm font-medium mt-1">Demo call with Sarah Chen</p>
                <p className="text-xs text-muted-foreground mt-0.5">Sentiment: <span className="text-green-600 font-medium">Positive</span></p>
              </div>
              <div className="relative pl-6 pb-4 border-l border-border last:pb-0">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-muted" />
                <p className="text-xs text-muted-foreground">Yesterday, 10:30 AM</p>
                <p className="text-sm font-medium mt-1">Follow-up email to Acme Corp</p>
                <p className="text-xs text-muted-foreground mt-0.5">Open: <span className="text-primary font-medium">Yes</span></p>
              </div>
              <div className="relative pl-6 border-l border-border">
                <div className="absolute left-[-5px] top-1 w-2.5 h-2.5 rounded-full bg-muted" />
                <p className="text-xs text-muted-foreground">Mar 8, 4:15 PM</p>
                <p className="text-sm font-medium mt-1">New Lead: Michael Scott</p>
              </div>
            </div>
          </section>

          <section className="bg-primary/5 border border-primary/10 rounded-xl p-5">
            <h3 className="font-semibold text-primary flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4" />
              Insight of the Day
            </h3>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Deals involving 3 or more stakeholders in the 'Demo' stage have a 65% higher chance of closing. 
              <span className="font-medium text-primary"> Try mapping the IT team for Acme Corp.</span>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
