'use client';

import { useState, useEffect } from 'react';
import { ForumPost } from './ForumPost';
import { SearchInput } from './SearchInput';
import { Tag } from './Tag';
import { MessageSquare, TrendingUp, Users, Plus } from 'lucide-react';
import { motion } from 'framer-motion';

interface ForumThread {
  id: string;
  title: string;
  content: string;
  author: {
    username: string;
    avatar: string;
  };
  replies: number;
  likes: number;
  createdAt: string;
  tags: string[];
  animeTitle?: string;
}

export function Community() {
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetching forum data
    const mockThreads: ForumThread[] = [
      {
        id: '1',
        title: 'What did everyone think of the latest Attack on Titan episode?',
        content: 'The animation quality was incredible and the plot twists kept coming...',
        author: {
          username: 'TitanFan2024',
          avatar: '🔥',
        },
        replies: 24,
        likes: 45,
        createdAt: '2024-01-15T10:30:00Z',
        tags: ['Attack on Titan', 'Discussion'],
        animeTitle: 'Attack on Titan',
      },
      {
        id: '2',
        title: 'Underrated slice of life recommendations needed!',
        content: 'Looking for some hidden gems in the slice of life genre. Any suggestions?',
        author: {
          username: 'SliceOfLifeLover',
          avatar: '🌸',
        },
        replies: 18,
        likes: 32,
        createdAt: '2024-01-14T15:45:00Z',
        tags: ['Slice of Life', 'Recommendations'],
      },
      {
        id: '3',
        title: 'One Piece Chapter 1105 Discussion',
        content: 'The latest chapter has some major revelations about the void century...',
        author: {
          username: 'PirateKing',
          avatar: '🏴‍☠️',
        },
        replies: 67,
        likes: 89,
        createdAt: '2024-01-13T09:15:00Z',
        tags: ['One Piece', 'Manga', 'Discussion'],
        animeTitle: 'One Piece',
      },
      {
        id: '4',
        title: 'Best anime openings of 2024 so far?',
        content: 'What are your favorite anime openings from this year? Mine has to be...',
        author: {
          username: 'MusicLover',
          avatar: '🎵',
        },
        replies: 43,
        likes: 78,
        createdAt: '2024-01-12T20:00:00Z',
        tags: ['Music', 'Openings', 'Discussion'],
      },
    ];

    setTimeout(() => {
      setThreads(mockThreads);
      setLoading(false);
    }, 1000);
  }, []);

  const filters = [
    { id: 'all', label: 'All Discussions' },
    { id: 'hot', label: 'Hot' },
    { id: 'new', label: 'New' },
    { id: 'recommendations', label: 'Recommendations' },
  ];

  const stats = [
    { label: 'Active Discussions', value: '1,247', icon: MessageSquare },
    { label: 'Weekly Members', value: '12.5K', icon: Users },
    { label: 'Trending Topics', value: '89', icon: TrendingUp },
  ];

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="animate-pulse">
          <div className="h-8 bg-surface/50 rounded-lg w-48 mb-4" />
          <div className="grid grid-cols-3 gap-4 mb-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="h-20 bg-surface/50 rounded-lg" />
            ))}
          </div>
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-textPrimary mb-2">Community</h1>
          <p className="text-textSecondary">Join the anime discussion</p>
        </div>
        <button className="button-primary flex items-center space-x-2">
          <Plus className="w-4 h-4" />
          <span>New Thread</span>
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-effect rounded-lg p-4 text-center"
            >
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                <Icon className="w-5 h-5 text-primary" />
              </div>
              <div className="text-xl font-bold text-textPrimary">{stat.value}</div>
              <div className="text-sm text-textSecondary">{stat.label}</div>
            </motion.div>
          );
        })}
      </div>

      {/* Search and Filters */}
      <div className="space-y-4">
        <SearchInput placeholder="Search discussions..." variant="withClearButton" />
        
        <div className="flex flex-wrap gap-2">
          {filters.map((filterOption) => (
            <button
              key={filterOption.id}
              onClick={() => setFilter(filterOption.id)}
              className={`px-4 py-2 rounded-lg transition-all ${
                filter === filterOption.id
                  ? 'bg-primary/20 text-primary border border-primary/30'
                  : 'bg-surface/50 text-textSecondary hover:text-textPrimary hover:bg-surface/70 border border-white/10'
              }`}
            >
              {filterOption.label}
            </button>
          ))}
        </div>
      </div>

      {/* Forum Threads */}
      <div className="space-y-4">
        {threads.map((thread, index) => (
          <motion.div
            key={thread.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <ForumPost thread={thread} variant="withAvatar" />
          </motion.div>
        ))}
      </div>

      {/* Load More */}
      <div className="text-center">
        <button className="button-secondary">Load More Discussions</button>
      </div>
    </div>
  );
}
