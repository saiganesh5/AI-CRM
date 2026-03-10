import React, { useState } from 'react';
import { Search, Bell, Sparkles, User, Sun, Moon } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';

export const Header: React.FC = () => {
  const [query, setQuery] = useState('');
  const { user } = useAuth();
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate NLP query
    console.log('Querying CRM with:', query);
  };

  return (
    <header className="h-16 border-b border-border bg-background px-6 flex items-center justify-between sticky top-0 z-10">
      <div className="flex-1 max-w-2xl relative group">
        <form onSubmit={handleSearch} className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground group-focus-within:text-primary transition-colors" />
          <input
            type="text"
            placeholder='Ask AI... (e.g., "Show me deals over $100k")'
            className="w-full bg-secondary/50 border border-transparent focus:border-primary focus:bg-background h-10 pl-10 pr-12 rounded-full text-sm outline-none transition-all"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <kbd className="text-[10px] bg-muted px-1.5 py-0.5 rounded border border-border text-muted-foreground font-sans">⌘K</kbd>
            <Sparkles className="w-4 h-4 text-primary animate-pulse" />
          </div>
        </form>
      </div>

      <div className="flex items-center gap-4">
        <button 
          onClick={toggleTheme}
          className="p-2 hover:bg-secondary rounded-full relative transition-colors"
          title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
        >
          {theme === 'dark' ? (
            <Sun className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
          ) : (
            <Moon className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
          )}
        </button>
        <button className="p-2 hover:bg-secondary rounded-full relative">
          <Bell className="w-5 h-5 text-muted-foreground" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full border-2 border-background" />
        </button>
        <div className="h-8 w-[1px] bg-border mx-2" />
        <div className="flex items-center gap-3 pl-2">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">{user?.name || 'User'}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role ? user.role.toLowerCase().replace('_', ' ') : 'Account Executive'}</p>
          </div>
          <div className="w-9 h-9 bg-primary/10 rounded-full flex items-center justify-center border border-primary/20 text-primary font-bold text-sm">
            {user?.name ? user.name.charAt(0) : <User className="w-5 h-5 text-primary" />}
          </div>
        </div>
      </div>
    </header>
  );
};
