import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  MoreHorizontal, 
  Sparkles, 
  ExternalLink,
  Mail,
  Building2,
  Calendar,
  X
} from 'lucide-react';
import { api } from '@/lib/api';
import { Lead } from '@/types';
import { cn } from '@/lib/utils';

const LeadRow = ({ lead, onClick }: { lead: Lead; onClick: () => void }) => (
  <tr 
    className="hover:bg-secondary/30 transition-colors cursor-pointer border-b border-border last:border-0"
    onClick={onClick}
  >
    <td className="py-4 px-4">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
          {lead.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <p className="font-medium text-sm">{lead.name}</p>
          <p className="text-xs text-muted-foreground">{lead.email}</p>
        </div>
      </div>
    </td>
    <td className="py-4 px-4">
      <div className="flex items-center gap-2">
        <Building2 className="w-4 h-4 text-muted-foreground" />
        <span className="text-sm">{lead.company}</span>
      </div>
    </td>
    <td className="py-4 px-4 text-sm text-muted-foreground">{lead.title}</td>
    <td className="py-4 px-4">
      <span className={cn(
        "px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider",
        lead.status === 'Enriched' ? "bg-green-100 text-green-700" :
        lead.status === 'New' ? "bg-blue-100 text-blue-700" :
        lead.status === 'Qualified' ? "bg-purple-100 text-purple-700" :
        "bg-secondary text-muted-foreground"
      )}>
        {lead.status}
      </span>
    </td>
    <td className="py-4 px-4 text-sm text-muted-foreground">
      {new Date(lead.createdAt).toLocaleDateString()}
    </td>
    <td className="py-4 px-4 text-right">
      <button className="p-1.5 hover:bg-secondary rounded-md">
        <MoreHorizontal className="w-4 h-4 text-muted-foreground" />
      </button>
    </td>
  </tr>
);

const EnrichmentPanel = ({ lead, onClose }: { lead: Lead; onClose: () => void }) => (
  <div className="fixed inset-y-0 right-0 w-full max-w-md bg-background border-l border-border shadow-2xl z-50 flex flex-col animate-in slide-in-from-right duration-300">
    <div className="p-6 border-b border-border flex items-center justify-between">
      <h3 className="text-lg font-bold">Lead Enrichment</h3>
      <button onClick={onClose} className="p-2 hover:bg-secondary rounded-full">
        <X className="w-5 h-5" />
      </button>
    </div>
    
    <div className="flex-1 overflow-y-auto p-6 space-y-8">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-2xl bg-primary flex items-center justify-center text-white text-2xl font-bold">
          {lead.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <h4 className="text-xl font-bold">{lead.name}</h4>
          <p className="text-muted-foreground">{lead.title} @ {lead.company}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className="bg-primary/10 text-primary text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wide">
              {lead.buyerPersona || 'AI Analyzing...'}
            </span>
          </div>
        </div>
      </div>

      <section className="space-y-4">
        <div className="flex items-center gap-2 text-primary font-semibold">
          <Sparkles className="w-4 h-4" />
          <h5 className="text-sm">AI-Powered Insights</h5>
        </div>
        <div className="bg-primary/5 border border-primary/10 rounded-xl p-4 space-y-4">
          <div>
            <p className="text-[10px] font-bold text-primary/70 uppercase tracking-widest mb-1">Company News Summary</p>
            <p className="text-sm leading-relaxed text-foreground/90">
              {lead.newsSummary || "Scanning corporate press releases and news outlets..."}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-[10px] font-bold text-primary/70 uppercase tracking-widest mb-1">Industry</p>
              <p className="text-sm">{lead.industry || 'Analyzing...'}</p>
            </div>
            <div>
              <p className="text-[10px] font-bold text-primary/70 uppercase tracking-widest mb-1">Tech Stack</p>
              <div className="flex flex-wrap gap-1 mt-1">
                {lead.techStack?.map(tech => (
                  <span key={tech} className="bg-background border border-border px-1.5 py-0.5 rounded text-[10px]">{tech}</span>
                )) || <span className="text-xs text-muted-foreground italic">Identifying...</span>}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h5 className="text-sm font-semibold">Contact Details</h5>
        <div className="space-y-2">
          <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{lead.email}</span>
            </div>
            <button className="text-primary hover:bg-primary/10 p-1 rounded">
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center justify-between p-3 bg-secondary/30 rounded-lg">
            <div className="flex items-center gap-3">
              <Building2 className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm">{lead.company}</span>
            </div>
            <button className="text-primary hover:bg-primary/10 p-1 rounded">
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <h5 className="text-sm font-semibold">Icebreaker Suggestions</h5>
        <div className="p-3 border border-dashed border-border rounded-lg bg-card text-sm italic text-muted-foreground">
          "Hi {lead.name.split(' ')[0]}, saw the news about Acme's expansion into edge computing. With our infrastructure module, we helped similar teams reduce latency by 30%. Would love to chat about your Q3 goals."
        </div>
      </section>
    </div>

    <div className="p-6 border-t border-border flex gap-3">
      <button className="flex-1 bg-primary text-primary-foreground py-2 rounded-lg font-medium hover:opacity-90 transition-opacity">
        Convert to Opportunity
      </button>
      <button className="flex-1 bg-secondary text-secondary-foreground py-2 rounded-lg font-medium hover:bg-secondary/80 transition-colors">
        Send Email
      </button>
    </div>
  </div>
);

const Leads: React.FC = () => {
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [leads, setLeads] = useState<Lead[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    api.getLeads().then(data => {
      setLeads(data);
      setIsLoading(false);
    }).catch(err => {
      console.error('Failed to fetch leads', err);
      setIsLoading(false);
    });
  }, []);

  const filteredLeads = leads.filter(l => 
    l.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    l.company.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Leads</h2>
          <p className="text-muted-foreground text-sm">Manage and enrich your inbound prospects.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm hover:bg-secondary/80 transition-colors">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm hover:opacity-90 transition-opacity">
            <Plus className="w-4 h-4" />
            Add Lead
          </button>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="p-4 border-b border-border bg-secondary/10">
          <div className="relative max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search leads..."
              className="w-full bg-background border border-border h-9 pl-10 pr-4 rounded-md text-sm outline-none focus:ring-1 focus:ring-primary transition-all"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-secondary/30 text-[10px] font-bold uppercase tracking-wider text-muted-foreground border-b border-border">
                <th className="py-3 px-4">Lead Name</th>
                <th className="py-3 px-4">Company</th>
                <th className="py-3 px-4">Title</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Created At</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    Loading leads...
                  </td>
                </tr>
              ) : filteredLeads.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-muted-foreground">
                    No leads found.
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead) => (
                  <LeadRow key={lead.id} lead={lead} onClick={() => setSelectedLead(lead)} />
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {selectedLead && (
        <EnrichmentPanel 
          lead={selectedLead} 
          onClose={() => setSelectedLead(null)} 
        />
      )}
    </div>
  );
};

export default Leads;
