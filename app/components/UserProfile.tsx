'use client';

import { useState } from 'react';
import { Identity, Name, Avatar } from '@coinbase/onchainkit/identity';
import { ConnectWallet, Wallet } from '@coinbase/onchainkit/wallet';
import { Tag } from './Tag';
import { Settings, Star, Trophy, Calendar, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

export function UserProfile() {
  const [preferences, setPreferences] = useState({
    favoriteGenres: ['Action', 'Adventure', 'Sci-Fi', 'Romance'],
    notifications: true,
    privacy: 'public',
  });

  const stats = [
    { label: 'Total Watched', value: '247', icon: Star, color: 'text-yellow-400' },
    { label: 'Current Streak', value: '15 days', icon: TrendingUp, color: 'text-green-400' },
    { label: 'Achievements', value: '12', icon: Trophy, color: 'text-accent' },
    { label: 'Member Since', value: 'Jan 2024', icon: Calendar, color: 'text-primary' },
  ];

  const achievements = [
    { name: 'First Watch', description: 'Completed your first anime', earned: true },
    { name: 'Binge Master', description: 'Watched 10 episodes in one day', earned: true },
    { name: 'Genre Explorer', description: 'Watched anime from 5 different genres', earned: true },
    { name: 'Community Member', description: 'Made your first forum post', earned: false },
    { name: 'Streak Champion', description: 'Maintained a 30-day watch streak', earned: false },
    { name: 'Top Contributor', description: 'Helped 50 users with recommendations', earned: false },
  ];

  return (
    <div className="space-y-8">
      {/* Profile Header */}
      <div className="glass-effect rounded-xl p-8 relative overflow-hidden">
        <div className="flex items-start space-x-6">
          <div className="w-20 h-20 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
            A
          </div>
          
          <div className="flex-1">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-textPrimary mb-1">AnimeVerse User</h1>
                <p className="text-textSecondary">Anime enthusiast since 2024</p>
              </div>
              
              <button className="flex items-center space-x-2 px-4 py-2 bg-surface/50 hover:bg-surface/70 rounded-lg transition-colors border border-white/10">
                <Settings className="w-4 h-4" />
                <span>Settings</span>
              </button>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {preferences.favoriteGenres.map((genre) => (
                <Tag key={genre} variant="genre" size="sm">
                  {genre}
                </Tag>
              ))}
            </div>

            {/* Wallet Connection */}
            <div className="mt-4">
              <ConnectWallet />
            </div>
          </div>
        </div>
        
        {/* Background decoration */}
        <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-primary/10 to-accent/10 rounded-full blur-3xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-lg p-6 text-center"
            >
              <div className={`w-12 h-12 rounded-full bg-surface/50 flex items-center justify-center mx-auto mb-3`}>
                <Icon className={`w-6 h-6 ${stat.color}`} />
              </div>
              <div className="text-xl font-bold text-textPrimary mb-1">{stat.value}</div>
              <div className="text-sm text-textSecondary">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Achievements Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-textPrimary">Achievements</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {achievements.map((achievement, index) => (
            <motion.div
              key={achievement.name}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`glass-effect rounded-lg p-4 relative overflow-hidden ${
                achievement.earned ? 'border-accent/30' : 'border-white/10'
              }`}
            >
              <div className="flex items-start space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                  achievement.earned 
                    ? 'bg-accent/20 text-accent' 
                    : 'bg-surface/50 text-textSecondary'
                }`}>
                  <Trophy className="w-5 h-5" />
                </div>
                
                <div className="flex-1">
                  <h3 className={`font-semibold mb-1 ${
                    achievement.earned ? 'text-textPrimary' : 'text-textSecondary'
                  }`}>
                    {achievement.name}
                  </h3>
                  <p className="text-sm text-textSecondary">
                    {achievement.description}
                  </p>
                </div>
                
                {achievement.earned && (
                  <div className="w-6 h-6 bg-accent rounded-full flex items-center justify-center">
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              
              {achievement.earned && (
                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-accent/50 to-primary/50" />
              )}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Preferences Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-textPrimary">Preferences</h2>
        
        <div className="glass-effect rounded-lg p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Favorite Genres
            </label>
            <div className="flex flex-wrap gap-2">
              {preferences.favoriteGenres.map((genre) => (
                <Tag key={genre} variant="genre" size="sm">
                  {genre} ×
                </Tag>
              ))}
              <button className="button-secondary text-xs px-3 py-1">
                + Add Genre
              </button>
            </div>
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <label className="text-sm font-medium text-textPrimary">
                Email Notifications
              </label>
              <p className="text-xs text-textSecondary">
                Get notified about new episodes and discussions
              </p>
            </div>
            <button
              onClick={() => setPreferences(prev => ({ ...prev, notifications: !prev.notifications }))}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                preferences.notifications ? 'bg-primary' : 'bg-surface/50'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  preferences.notifications ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-textPrimary mb-2">
              Profile Visibility
            </label>
            <select
              value={preferences.privacy}
              onChange={(e) => setPreferences(prev => ({ ...prev, privacy: e.target.value }))}
              className="input-field w-full"
            >
              <option value="public">Public</option>
              <option value="friends">Friends Only</option>
              <option value="private">Private</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
}
