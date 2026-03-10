import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Users,
  Kanban,
  Building2,
  Video,
  Mail,
  BarChart3,
  Search,
  Settings,
  BrainCircuit,
  LogOut
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/' },
  { icon: Users, label: 'Leads', path: '/leads' },
  { icon: Kanban, label: 'Pipeline', path: '/pipeline' },
  { icon: Building2, label: 'Accounts', path: '/accounts' },
  { icon: Mail, label: 'Emails', path: '/emails' },
  { icon: Video, label: 'Meetings', path: '/meetings' },
  { icon: BrainCircuit, label: 'AI Insights', path: '/insights' },
];

export const Sidebar: React.FC = () => {
  const { logout } = useAuth();

  return (
    <aside className="w-64 bg-sidebar border-r border-sidebar-border h-full flex flex-col">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
          <BrainCircuit className="text-primary-foreground w-5 h-5" />
        </div>
        <h1 className="font-bold text-xl tracking-tight text-sidebar-foreground">AI CRM</h1>
      </div>

      <nav className="flex-1 px-4 space-y-1 py-4">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) => cn(
              "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
              isActive
                ? "bg-sidebar-accent text-sidebar-primary font-medium"
                : "text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground"
            )}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="p-4 border-t border-sidebar-border space-y-2">
        <button className="flex items-center gap-3 px-3 py-2 w-full text-muted-foreground hover:bg-sidebar-accent hover:text-sidebar-foreground rounded-md transition-colors">
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </button>
        <button
          onClick={logout}
          className="flex items-center gap-3 px-3 py-2 w-full text-destructive hover:bg-destructive/10 rounded-md transition-colors font-medium"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};
