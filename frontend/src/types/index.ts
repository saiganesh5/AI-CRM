export type LeadStatus = 'New' | 'Enriched' | 'Contacted' | 'Qualified' | 'Unqualified';
export type DealStage = 'Discovery' | 'Demo' | 'Proposal' | 'Negotiation' | 'Closed Won' | 'Closed Lost';
export type InteractionType = 'Email' | 'Meeting' | 'Call' | 'LinkedIn';

export interface Lead {
  id: string;
  name: string;
  email: string;
  company: string;
  title: string;
  status: LeadStatus;
  industry?: string;
  techStack?: string[];
  newsSummary?: string;
  buyerPersona?: string;
  createdAt: string;
}

export interface Account {
  id: string;
  name: string;
  website: string;
  summary?: string;
  healthScore: number;
  industry: string;
  employeeCount: number;
}

export interface Contact {
  id: string;
  accountId: string;
  name: string;
  email: string;
  role: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  reportsToId?: string;
}

export interface Deal {
  id: string;
  accountId: string;
  name: string;
  value: number;
  stage: DealStage;
  closeDate: string;
  momentumScore: number;
  nextBestAction?: string;
  healthStatus: 'On Track' | 'At Risk' | 'Stalled';
}

export interface Interaction {
  id: string;
  contactId: string;
  type: InteractionType;
  date: string;
  summary: string;
  sentiment?: 'Positive' | 'Neutral' | 'Negative';
  transcript?: string;
  actionItems?: string[];
}

export interface Task {
  id: string;
  dealId?: string;
  description: string;
  dueDate: string;
  status: 'Pending' | 'Completed';
}

export interface OrgNode {
  contactId: string;
  reportsToId: string | null;
  influenceLevel: 'High' | 'Medium' | 'Low';
  connectionStrength: number;
}
