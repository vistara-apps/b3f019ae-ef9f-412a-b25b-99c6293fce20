'use client';

import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { Discovery } from './components/Discovery';
import { Watchlist } from './components/Watchlist';
import { Community } from './components/Community';
import { UserProfile } from './components/UserProfile';

export default function HomePage() {
  const [activeTab, setActiveTab] = useState('discovery');

  const renderContent = () => {
    switch (activeTab) {
      case 'discovery':
        return <Discovery />;
      case 'watchlist':
        return <Watchlist />;
      case 'community':
        return <Community />;
      case 'profile':
        return <UserProfile />;
      default:
        return <Discovery />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AppShell>
  );
}
