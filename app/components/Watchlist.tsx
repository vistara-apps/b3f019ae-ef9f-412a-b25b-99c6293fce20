'use client';

import { useState, useEffect } from 'react';
import { AnimeCard } from './AnimeCard';
import { WatchlistTracker } from './WatchlistTracker';
import { Tag } from './Tag';
import { Play, Clock, CheckCircle, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface WatchlistItem {
  anime: any;
  status: 'watching' | 'completed' | 'planned' | 'paused';
  progress: number;
  lastWatched?: string;
}

export function Watchlist() {
  const [watchlist, setWatchlist] = useState<WatchlistItem[]>([]);
  const [filter, setFilter] = useState<string>('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching watchlist data
    const fetchWatchlistData = async () => {
      try {
        // In a real app, this would fetch from your backend/Supabase
        const response = await fetch('https://api.jikan.moe/v4/top/anime?limit=12');
        const data = await response.json();
        
        // Simulate watchlist data with different statuses
        const mockWatchlist: WatchlistItem[] = data.data.map((anime: any, index: number) => ({
          anime,
          status: ['watching', 'completed', 'planned', 'paused'][index % 4] as any,
          progress: Math.floor(Math.random() * anime.episodes || 24),
          lastWatched: index < 6 ? new Date(Date.now() - Math.random() * 7 * 24 * 60 * 60 * 1000).toISOString() : undefined,
        }));
        
        setWatchlist(mockWatchlist);
      } catch (error) {
        console.error('Error fetching watchlist:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWatchlistData();
  }, []);

  const filteredWatchlist = filter === 'all' 
    ? watchlist 
    : watchlist.filter(item => item.status === filter);

  const stats = {
    watching: watchlist.filter(item => item.status === 'watching').length,
    completed: watchlist.filter(item => item.status === 'completed').length,
    planned: watchlist.filter(item => item.status === 'planned').length,
    paused: watchlist.filter(item => item.status === 'paused').length,
  };

  const filters = [
    { id: 'all', label: 'All', icon: null, count: watchlist.length },
    { id: 'watching', label: 'Watching', icon: Play, count: stats.watching },
    { id: 'completed', label: 'Completed', icon: CheckCircle, count: stats.completed },
    { id: 'planned', label: 'Plan to Watch', icon: Plus, count: stats.planned },
    { id: 'paused', label: 'Paused', icon: Clock, count: stats.paused },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-surface/50 rounded-lg w-48 mb-4" />
          <div className="flex space-x-2 mb-6">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="h-10 bg-surface/50 rounded-lg w-20" />
            ))}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="h-32 bg-surface/50 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-textPrimary mb-2">My Watchlist</h1>
        <p className="text-textSecondary">Track your anime watching progress</p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {filters.map((filterOption) => {
          const Icon = filterOption.icon;
          return (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                filter === filterOption.id
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-surface/50 text-textSecondary hover:text-textPrimary hover:bg-surface/70 border border-white/10'
              }`}
            >
              {Icon && <Icon className="w-4 h-4" />}
              <span className="font-medium">{filterOption.label}</span>
              <span className="bg-white/10 rounded-full px-2 py-0.5 text-xs">
                {filterOption.count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-effect rounded-lg p-4">
          <div className="text-2xl font-bold text-primary">{stats.watching}</div>
          <div className="text-sm text-textSecondary">Currently Watching</div>
        </div>
        <div className="glass-effect rounded-lg p-4">
          <div className="text-2xl font-bold text-green-400">{stats.completed}</div>
          <div className="text-sm text-textSecondary">Completed</div>
        </div>
        <div className="glass-effect rounded-lg p-4">
          <div className="text-2xl font-bold text-yellow-400">{stats.planned}</div>
          <div className="text-sm text-textSecondary">Plan to Watch</div>
        </div>
        <div className="glass-effect rounded-lg p-4">
          <div className="text-2xl font-bold text-orange-400">{stats.paused}</div>
          <div className="text-sm text-textSecondary">Paused</div>
        </div>
      </div>

      {/* Watchlist Items */}
      <div className="space-y-4">
        {filteredWatchlist.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-surface/50 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play className="w-8 h-8 text-textSecondary" />
            </div>
            <h3 className="text-lg font-semibold text-textPrimary mb-2">No anime found</h3>
            <p className="text-textSecondary mb-4">
              {filter === 'all' 
                ? "You haven't added any anime to your watchlist yet"
                : `No anime with ${filter} status`
              }
            </p>
            <button className="button-primary">
              Discover Anime
            </button>
          </div>
        ) : (
          filteredWatchlist.map((item, index) => (
            <motion.div
              key={item.anime.mal_id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="glass-effect rounded-lg p-4">
                <div className="flex items-start space-x-4">
                  <div className="w-16 h-20 flex-shrink-0">
                    <img
                      src={item.anime.images.jpg.large_image_url}
                      alt={item.anime.title}
                      className="w-full h-full object-cover rounded-md"
                    />
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold text-textPrimary truncate">{item.anime.title}</h3>
                      <Tag 
                        variant={item.status === 'completed' ? 'status' : 'genre'}
                        size="sm"
                      >
                        {item.status}
                      </Tag>
                    </div>
                    
                    {item.status === 'watching' && (
                      <WatchlistTracker
                        progress={item.progress}
                        total={item.anime.episodes || 24}
                        variant="progressIndicator"
                      />
                    )}
                    
                    <div className="flex items-center justify-between mt-3">
                      <div className="text-sm text-textSecondary">
                        {item.lastWatched ? (
                          `Last watched: ${new Date(item.lastWatched).toLocaleDateString()}`
                        ) : (
                          'Not started yet'
                        )}
                      </div>
                      
                      <div className="flex space-x-2">
                        {item.status === 'watching' && (
                          <button className="button-primary text-xs px-3 py-1">
                            Continue
                          </button>
                        )}
                        <button className="button-secondary text-xs px-3 py-1">
                          Edit
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
