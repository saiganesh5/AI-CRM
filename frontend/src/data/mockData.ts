import { Lead, Account, Contact, Deal, Interaction, Task } from '../types';

export const mockLeads: Lead[] = [
  {
    id: 'l1',
    name: 'Sarah Chen',
    email: 'sarah.chen@acme.com',
    company: 'Acme Corp',
    title: 'VP of Operations',
    status: 'Enriched',
    industry: 'Cloud Infrastructure',
    techStack: ['AWS', 'Kubernetes', 'Terraform'],
    newsSummary: 'Acme Corp recently raised $50M in Series C to expand their edge computing capabilities.',
    buyerPersona: 'Economic Buyer',
    createdAt: '2024-03-01T10:00:00Z',
  },
  {
    id: 'l2',
    name: 'Michael Scott',
    email: 'm.scott@dundermifflin.com',
    company: 'Dunder Mifflin',
    title: 'Regional Manager',
    status: 'New',
    createdAt: '2024-03-05T14:30:00Z',
  },
  {
    id: 'l3',
    name: 'Elena Rodriguez',
    email: 'elena@cyberdyne.io',
    company: 'Cyberdyne Systems',
    title: 'Head of Engineering',
    status: 'Qualified',
    industry: 'Artificial Intelligence',
    techStack: ['Python', 'PyTorch', 'NVIDIA'],
    newsSummary: 'Cyberdyne is pioneering new neural network architectures for robotics.',
    buyerPersona: 'Technical Influencer',
    createdAt: '2024-02-20T09:15:00Z',
  }
];

export const mockAccounts: Account[] = [
  {
    id: 'a1',
    name: 'Acme Corp',
    website: 'https://acme.com',
    summary: 'A leading provider of cloud infrastructure solutions with a focus on edge computing.',
    healthScore: 85,
    industry: 'Cloud Infrastructure',
    employeeCount: 1500,
  },
  {
    id: 'a2',
    name: 'Cyberdyne Systems',
    website: 'https://cyberdyne.io',
    summary: 'Specializing in advanced AI and robotics for industrial applications.',
    healthScore: 92,
    industry: 'AI & Robotics',
    employeeCount: 500,
  }
];

export const mockContacts: Contact[] = [
  {
    id: 'c1',
    accountId: 'a1',
    name: 'Sarah Chen',
    email: 'sarah.chen@acme.com',
    role: 'VP Operations',
    sentiment: 'Positive',
  },
  {
    id: 'c2',
    accountId: 'a1',
    name: 'John Doe',
    email: 'j.doe@acme.com',
    role: 'IT Director',
    sentiment: 'Neutral',
    reportsToId: 'c1'
  }
];

export const mockDeals: Deal[] = [
  {
    id: 'd1',
    accountId: 'a1',
    name: 'Acme Corp - Enterprise License',
    value: 150000,
    stage: 'Proposal',
    closeDate: '2024-06-30',
    momentumScore: 78,
    nextBestAction: 'Send updated ROI analysis for Q3 budget planning.',
    healthStatus: 'On Track',
  },
  {
    id: 'd2',
    accountId: 'a2',
    name: 'Cyberdyne - AI Integration',
    value: 85000,
    stage: 'Demo',
    closeDate: '2024-05-15',
    momentumScore: 45,
    nextBestAction: 'Re-engage technical lead after security review delay.',
    healthStatus: 'At Risk',
  }
];

export const mockInteractions: Interaction[] = [
  {
    id: 'i1',
    contactId: 'c1',
    type: 'Meeting',
    date: '2024-03-08T15:00:00Z',
    summary: 'Discussed Q3 expansion plans. Sarah is interested in the edge module but needs to see performance benchmarks.',
    sentiment: 'Positive',
    transcript: 'Sarah: We are looking at expanding to 5 new regions... AE: Our edge module handles that with < 10ms latency...',
    actionItems: ['Send latency benchmarks', 'Schedule demo with John Doe'],
  }
];

export const mockTasks: Task[] = [
  {
    id: 't1',
    dealId: 'd1',
    description: 'Send latency benchmarks to Sarah',
    dueDate: '2024-03-12',
    status: 'Pending',
  }
];
