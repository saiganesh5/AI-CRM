import React, { useState } from 'react';
import { 
  Building2, 
  Globe, 
  Users, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Activity,
  History,
  Phone,
  Mail,
  ChevronDown
} from 'lucide-react';
import { api } from '@/lib/api';
import { Account, Contact, Deal, Interaction } from '@/types';
import { cn } from '@/lib/utils';

const Accounts: React.FC = () => {
  const [account, setAccount] = useState<Account | null>(null);
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [deals, setDeals] = useState<Deal[]>([]);
  const [interactions, setInteractions] = useState<Interaction[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  React.useEffect(() => {
    // Fetch all needed data
    Promise.all([
      api.getAccounts(),
      api.getContacts(),
      api.getDeals(),
      api.getInteractions()
    ]).then(([accData, conData, dealData, intData]) => {
      // For demo purposes, pick the first account (like mockAccounts[0] did)
      const currentAccount = accData[0] || null;
      setAccount(currentAccount);
      if (currentAccount) {
        setContacts(conData.filter(c => c.accountId === currentAccount.id));
        setDeals(dealData.filter(d => d.accountId === currentAccount.id));
        setInteractions(intData); // ideally filter by contact, but leaving as is for demo
      }
      setIsLoading(false);
    }).catch(console.error);
  }, []);

  if (isLoading) return <div className="p-8 text-center">Loading account data...</div>;
  if (!account) return <div className="p-8 text-center text-muted-foreground">No accounts found.</div>;


  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-secondary flex items-center justify-center rounded-2xl border border-border">
            <Building2 className="w-8 h-8 text-primary" />
          </div>
          <div>
            <h2 className="text-3xl font-bold tracking-tight">{account.name}</h2>
            <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
              <a href={account.website} target="_blank" className="flex items-center gap-1 hover:text-primary">
                <Globe className="w-3.5 h-3.5" /> {account.website.replace('https://', '')}
              </a>
              <span className="flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> {account.employeeCount} employees
              </span>
              <span className="bg-primary/10 text-primary px-2 py-0.5 rounded text-[10px] font-bold">
                {account.industry}
              </span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:bg-secondary/80">Edit</button>
          <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg font-medium text-sm hover:opacity-90">Add Contact</button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-primary/5 border border-primary/10 rounded-2xl p-6">
            <div className="flex items-center gap-2 text-primary font-bold mb-3">
              <Sparkles className="w-5 h-5" />
              AI Relationship Summary
            </div>
            <p className="text-foreground/80 leading-relaxed">
              Acme Corp is currently a <span className="font-bold text-primary">high-health account</span> with active expansion conversations. 
              The operations team, led by Sarah Chen, is evaluating our edge computing module. 
              While sentiment is positive, we lack engagement with the IT Director (John Doe), which could be a risk for technical sign-off in Q3.
            </p>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-background/60 p-3 rounded-xl border border-primary/10">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Health Score</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold text-green-600">{account.healthScore}</span>
                  <span className="text-[10px] text-muted-foreground">/100</span>
                </div>
              </div>
              <div className="bg-background/60 p-3 rounded-xl border border-primary/10">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Lifetime Value</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold text-foreground">$245k</span>
                </div>
              </div>
              <div className="bg-background/60 p-3 rounded-xl border border-primary/10">
                <p className="text-[10px] font-bold text-muted-foreground uppercase">Open Pipeline</p>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="text-xl font-bold text-primary">$150k</span>
                </div>
              </div>
            </div>
          </section>

          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold">Activity Timeline</h3>
              <button className="text-sm font-medium text-primary flex items-center gap-1">
                View All History <ArrowRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-4">
              {interactions.slice(0, 3).map(interaction => (
                <div key={interaction.id} className="bg-card border border-border rounded-xl p-5 hover:border-primary/30 transition-colors">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-secondary rounded-lg">
                        <Activity className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm">{interaction.type} with Sarah Chen</p>
                        <p className="text-xs text-muted-foreground">{new Date(interaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <span className="px-2 py-0.5 bg-green-100 text-green-700 rounded text-[10px] font-bold">
                      {interaction.sentiment}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                    {interaction.summary}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {interaction.actionItems?.map((item, idx) => (
                      <span key={idx} className="bg-secondary px-2 py-1 rounded text-[10px] font-medium border border-border">
                        Action: {item}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        <div className="space-y-6">
          <section className="bg-card border border-border rounded-2xl p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-bold">Contacts</h3>
              <Users className="w-4 h-4 text-muted-foreground" />
            </div>
            <div className="space-y-4">
              {contacts.map(contact => (
                <div key={contact.id} className="flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center font-bold text-xs text-muted-foreground">
                      {contact.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="text-sm font-semibold group-hover:text-primary transition-colors">{contact.name}</p>
                      <p className="text-[10px] text-muted-foreground">{contact.role}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="p-1.5 hover:bg-secondary rounded"><Mail className="w-3.5 h-3.5" /></button>
                    <button className="p-1.5 hover:bg-secondary rounded"><Phone className="w-3.5 h-3.5" /></button>
                  </div>
                </div>
              ))}
              <button className="w-full py-2 text-sm font-medium text-primary hover:bg-primary/5 rounded-lg border border-dashed border-primary/20 mt-2 transition-all">
                Map Org Chart
              </button>
            </div>
          </section>

          <section className="bg-card border border-border rounded-2xl p-6">
            <h3 className="font-bold mb-4">Active Deals</h3>
            <div className="space-y-3">
              {deals.map(deal => (
                <div key={deal.id} className="p-3 border border-border rounded-xl hover:bg-secondary/20 transition-colors cursor-pointer">
                  <div className="flex justify-between items-start">
                    <p className="text-sm font-semibold truncate pr-2">{deal.name}</p>
                    <span className="text-xs font-bold text-primary">${(deal.value / 1000).toFixed(0)}k</span>
                  </div>
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">{deal.stage}</span>
                    <span className={cn(
                      "text-[10px] font-bold px-1.5 py-0.5 rounded",
                      deal.healthStatus === 'On Track' ? "text-green-600 bg-green-50" : "text-amber-600 bg-amber-50"
                    )}>
                      {deal.healthStatus}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Accounts;
