'use client';

import { useState, useEffect } from 'react';
import { AnimeCard } from './AnimeCard';
import { Tag } from './Tag';
import { motion } from 'framer-motion';
import { TrendingUp, Star, Clock, Users } from 'lucide-react';

interface Anime {
  mal_id: number;
  title: string;
  synopsis: string;
  genres: { name: string }[];
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  score: number;
  status: string;
  episodes: number;
}

export function Discovery() {
  const [recommendations, setRecommendations] = useState<Anime[]>([]);
  const [discussions, setDiscussions] = useState<Anime[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnimeData = async () => {
      try {
        // Fetch top anime for recommendations
        const topResponse = await fetch('https://api.jikan.moe/v4/top/anime?limit=8');
        const topData = await topResponse.json();
        setRecommendations(topData.data || []);

        // Fetch seasonal anime for discussions
        const seasonalResponse = await fetch('https://api.jikan.moe/v4/seasons/now?limit=8');
        const seasonalData = await seasonalResponse.json();
        setDiscussions(seasonalData.data || []);
      } catch (error) {
        console.error('Error fetching anime data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAnimeData();
  }, []);

  const stats = [
    { label: 'Favorites', value: '2,547', icon: Star, trend: '+12%' },
    { label: 'Watching', value: '1,234', icon: Clock, trend: '+8%' },
    { label: 'Members', value: '45.2K', icon: Users, trend: '+15%' },
    { label: 'Discussions', value: '892', icon: TrendingUp, trend: '+23%' }
  ];

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="animate-pulse">
          <div className="h-8 bg-surface/50 rounded-lg w-48 mb-4" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-24 bg-surface/50 rounded-lg" />
            ))}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-64 bg-surface/50 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <div className="relative">
        <div className="glass-effect rounded-xl p-8 relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gradient">AnimeVerse Flow</h1>
                <p className="text-textSecondary">Discover your next favorite anime</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2 mb-6">
              <Tag variant="genre">Discovery</Tag>
              <Tag variant="genre">Personalized</Tag>
              <Tag variant="genre">Watchlist</Tag>
              <Tag variant="status">Discussions</Tag>
            </div>
          </div>
          
          {/* Background decoration */}
          <div className="absolute top-4 right-4 w-32 h-32 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-2xl" />
        </div>
      </div>

      {/* Stats Dashboard */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-lg p-6 relative overflow-hidden"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm text-green-400 font-medium">{stat.trend}</span>
              </div>
              <div className="space-y-1">
                <p className="text-2xl font-bold text-textPrimary">{stat.value}</p>
                <p className="text-sm text-textSecondary">{stat.label}</p>
              </div>
              <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-primary/50 to-accent/50" />
            </motion.div>
          );
        })}
      </div>

      {/* Recommendations Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-2">Recommendations</h2>
            <p className="text-textSecondary">Curated picks just for you</p>
          </div>
          <button className="button-primary">See All</button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {recommendations.map((anime, index) => (
            <motion.div
              key={anime.mal_id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <AnimeCard anime={anime} variant="compact" />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Discussions Section */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-textPrimary mb-2">Discussions</h2>
            <p className="text-textSecondary">Join the conversation</p>
          </div>
          <button className="button-secondary">View All</button>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {discussions.map((anime, index) => (
            <motion.div
              key={anime.mal_id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <AnimeCard anime={anime} variant="compact" showDiscussion />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
