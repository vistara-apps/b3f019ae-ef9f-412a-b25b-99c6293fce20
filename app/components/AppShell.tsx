'use client';

import { ReactNode } from 'react';
import { Search, Home, BookOpen, MessageSquare, User, Sparkles } from 'lucide-react';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';
import { motion } from 'framer-motion';

interface AppShellProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function AppShell({ children, activeTab, onTabChange }: AppShellProps) {
  const navItems = [
    { id: 'discovery', icon: Home, label: 'Discovery' },
    { id: 'watchlist', icon: BookOpen, label: 'Watchlist' },
    { id: 'community', icon: MessageSquare, label: 'Community' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen flex bg-bg">
      {/* Floating background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl float-animation" />
        <div className="absolute top-40 right-20 w-32 h-32 bg-accent/20 rounded-full blur-xl float-animation" />
        <div className="absolute bottom-40 left-1/4 w-16 h-16 bg-primary/30 rounded-full blur-lg float-animation" />
        <div className="absolute top-1/3 right-1/3 w-24 h-24 bg-accent/15 rounded-full blur-xl float-animation" />
      </div>

      {/* Sidebar Navigation */}
      <nav className="w-64 bg-surface/40 backdrop-blur-lg border-r border-white/10 p-6 flex flex-col">
        {/* Logo */}
        <div className="flex items-center space-x-3 mb-12">
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Sparkles className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gradient">AnimeVerse</h1>
            <p className="text-sm text-textSecondary">Flow</p>
          </div>
        </div>

        {/* Navigation Items */}
        <ul className="space-y-2 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-150 ${
                    activeTab === item.id
                      ? 'bg-primary/20 text-primary border border-primary/30'
                      : 'text-textSecondary hover:text-textPrimary hover:bg-surface/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Connect Wallet */}
        <div className="mt-8">
          <ConnectWallet />
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden">
        {/* Header */}
        <header className="bg-surface/30 backdrop-blur-lg border-b border-white/10 p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-textSecondary w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search anime..."
                  className="input-field pl-10 w-80"
                />
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="w-8 h-8 bg-gradient-to-br from-accent to-primary rounded-full" />
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="h-full overflow-auto p-6">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        </div>
      </main>
    </div>
  );
}
