import axios from 'axios';
import { VITE_API_URL } from '@/config';
import { Lead, Account, Contact, Deal, Interaction, Task } from '@/types';

// Default axios instance
const apiClient = axios.create({
  baseURL: VITE_API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Optionally add interceptors here for JWT tokens if available in localStorage
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const api = {
  // Auth
  login: async (email: string, password: string) => {
    const res = await apiClient.post('/auth/login', { email, password });
    return res.data;
  },
  register: async (name: string, email: string, password: string) => {
    const res = await apiClient.post('/auth/register', { name, email, password });
    return res.data;
  },
  me: async () => {
    const res = await apiClient.get('/auth/me');
    return res.data;
  },

  // Leads
  getLeads: async (search?: string): Promise<Lead[]> => {
    const res = await apiClient.get('/leads', { params: { search } });
    return res.data;
  },
  
  // Accounts
  getAccounts: async (): Promise<Account[]> => {
    const res = await apiClient.get('/accounts');
    return res.data;
  },
  
  // Contacts
  getContacts: async (accountId?: string): Promise<Contact[]> => {
    const res = await apiClient.get('/contacts', { params: { accountId } });
    return res.data;
  },
  
  // Deals
  getDeals: async (accountId?: string): Promise<Deal[]> => {
    const res = await apiClient.get('/deals', { params: { accountId } });
    return res.data;
  },
  
  // Interactions
  getInteractions: async (contactId?: string): Promise<Interaction[]> => {
    const res = await apiClient.get('/interactions', { params: { contactId } });
    return res.data;
  },
  
  // Tasks
  getTasks: async (dealId?: string): Promise<Task[]> => {
    const res = await apiClient.get('/tasks', { params: { dealId } });
    return res.data;
  },
};
