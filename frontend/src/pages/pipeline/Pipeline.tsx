import React, { useState } from 'react';
import { 
  Plus, 
  MoreHorizontal, 
  Target, 
  Sparkles, 
  AlertCircle,
  Clock,
  ChevronRight
} from 'lucide-react';
import { api } from '@/lib/api';
import { Deal, DealStage } from '@/types';
import { cn } from '@/lib/utils';

const stages: DealStage[] = ['Discovery', 'Demo', 'Proposal', 'Negotiation', 'Closed Won'];

const DealCard = ({ deal }: { deal: Deal }) => (
  <div className="bg-card border border-border rounded-lg p-3 shadow-sm hover:shadow-md transition-all cursor-grab active:cursor-grabbing group">
    <div className="flex justify-between items-start mb-2">
      <h4 className="font-semibold text-xs leading-tight group-hover:text-primary transition-colors">{deal.name}</h4>
      <button className="p-1 hover:bg-secondary rounded opacity-0 group-hover:opacity-100 transition-opacity">
        <MoreHorizontal className="w-3.5 h-3.5 text-muted-foreground" />
      </button>
    </div>
    
    <div className="flex items-center gap-2 mb-3">
      <span className="text-[10px] font-bold text-muted-foreground">${(deal.value / 1000).toFixed(0)}k</span>
      <span className="text-[10px] text-muted-foreground">•</span>
      <span className="text-[10px] text-muted-foreground">{new Date(deal.closeDate).toLocaleDateString()}</span>
    </div>

    <div className="space-y-2">
      <div className="flex items-center justify-between text-[10px]">
        <span className="text-muted-foreground font-medium flex items-center gap-1">
          <Target className="w-3 h-3" /> Momentum
        </span>
        <span className={cn(
          "font-bold",
          deal.momentumScore > 70 ? "text-green-600" : deal.momentumScore > 40 ? "text-amber-600" : "text-destructive"
        )}>
          {deal.momentumScore}%
        </span>
      </div>
      <div className="w-full bg-secondary h-1 rounded-full overflow-hidden">
        <div 
          className={cn(
            "h-full rounded-full transition-all duration-1000",
            deal.momentumScore > 70 ? "bg-green-500" : deal.momentumScore > 40 ? "bg-amber-500" : "bg-destructive"
          )}
          style={{ width: `${deal.momentumScore}%` }}
        />
      </div>
    </div>

    {deal.healthStatus === 'At Risk' && (
      <div className="mt-3 flex items-center gap-1.5 text-[10px] text-destructive bg-destructive/5 p-1.5 rounded border border-destructive/10">
        <AlertCircle className="w-3 h-3" />
        <span className="font-semibold uppercase tracking-wider">At Risk</span>
      </div>
    )}

    {deal.nextBestAction && (
      <div className="mt-3 pt-3 border-t border-border group-hover:border-primary/20 transition-colors">
        <div className="flex items-center gap-1.5 text-[10px] text-primary font-bold mb-1">
          <Sparkles className="w-3 h-3" />
          AI NEXT STEP
        </div>
        <p className="text-[10px] leading-relaxed text-muted-foreground line-clamp-2">
          {deal.nextBestAction}
        </p>
      </div>
    )}
  </div>
);

const Pipeline: React.FC = () => {
  const [deals, setDeals] = useState<Deal[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    api.getDeals().then(data => {
      setDeals(data);
      setIsLoading(false);
    }).catch(err => {
      console.error('Failed to fetch deals', err);
      setIsLoading(false);
    });
  }, []);

  const totalValue = deals.reduce((sum, d) => sum + d.value, 0);

  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Pipeline</h2>
          <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Clock className="w-4 h-4" /> Updated just now
            </span>
            <span>Total Value: <span className="text-foreground font-semibold">${(totalValue / 1000000).toFixed(1)}M</span></span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            New Deal
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-x-auto pb-4">
        <div className="flex h-full gap-4 min-w-[1200px]">
          {stages.map((stage) => {
            const stageDeals = deals.filter(d => d.stage === stage);
            const totalValue = stageDeals.reduce((sum, d) => sum + d.value, 0);

            return (
              <div key={stage} className="flex-1 min-w-[240px] flex flex-col bg-secondary/20 rounded-xl p-2.5">
                <div className="flex items-center justify-between px-2 py-3 mb-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-sm">{stage}</h3>
                    <span className="text-[10px] bg-secondary px-1.5 py-0.5 rounded-full text-muted-foreground font-bold">
                      {stageDeals.length}
                    </span>
                  </div>
                  <span className="text-xs font-semibold text-muted-foreground">
                    ${(totalValue / 1000).toFixed(0)}k
                  </span>
                </div>

                <div className="flex-1 space-y-3 overflow-y-auto pr-1 flex flex-col items-center">
                  {isLoading ? (
                    <div className="py-8 text-xs text-muted-foreground w-full text-center">Loading...</div>
                  ) : stageDeals.map((deal) => (
                    <DealCard key={deal.id} deal={deal} />
                  ))}
                  <button className="w-full py-2 border border-dashed border-border rounded-lg text-xs font-medium text-muted-foreground hover:bg-secondary/50 hover:border-muted-foreground transition-all flex items-center justify-center gap-1">
                    <Plus className="w-3 h-3" /> Add Deal
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pipeline;
