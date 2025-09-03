'use client';

import Image from 'next/image';
import { Star, MessageSquare, Plus, Check } from 'lucide-react';
import { Tag } from './Tag';
import { useState } from 'react';
import { motion } from 'framer-motion';

interface Anime {
  mal_id: number;
  title: string;
  synopsis?: string;
  genres: { name: string }[];
  images: {
    jpg: {
      large_image_url: string;
    };
  };
  score?: number;
  status?: string;
  episodes?: number;
}

interface AnimeCardProps {
  anime: Anime;
  variant?: 'compact' | 'detailed';
  showDiscussion?: boolean;
}

export function AnimeCard({ anime, variant = 'compact', showDiscussion = false }: AnimeCardProps) {
  const [isInWatchlist, setIsInWatchlist] = useState(false);

  const handleAddToWatchlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsInWatchlist(!isInWatchlist);
  };

  if (variant === 'detailed') {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="anime-card p-6 cursor-pointer"
      >
        <div className="flex space-x-4">
          <div className="relative w-24 h-32 flex-shrink-0">
            <Image
              src={anime.images.jpg.large_image_url}
              alt={anime.title}
              fill
              className="object-cover rounded-md"
            />
          </div>
          
          <div className="flex-1 space-y-3">
            <div>
              <h3 className="font-semibold text-textPrimary line-clamp-2">{anime.title}</h3>
              <p className="text-sm text-textSecondary line-clamp-2 mt-1">
                {anime.synopsis?.slice(0, 120)}...
              </p>
            </div>
            
            <div className="flex flex-wrap gap-1">
              {anime.genres.slice(0, 2).map((genre) => (
                <Tag key={genre.name} variant="genre" size="sm">
                  {genre.name}
                </Tag>
              ))}
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {anime.score && (
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm font-medium">{anime.score}</span>
                  </div>
                )}
              </div>
              
              <button
                onClick={handleAddToWatchlist}
                className={`p-2 rounded-md transition-colors ${
                  isInWatchlist
                    ? 'bg-green-500/20 text-green-400'
                    : 'bg-primary/20 text-primary hover:bg-primary/30'
                }`}
              >
                {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      whileHover={{ scale: 1.05, y: -5 }}
      className="anime-card cursor-pointer relative overflow-hidden group"
    >
      <div className="relative aspect-[3/4]">
        <Image
          src={anime.images.jpg.large_image_url}
          alt={anime.title}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        {/* Score Badge */}
        {anime.score && (
          <div className="absolute top-2 left-2 bg-black/70 backdrop-blur-sm rounded-md px-2 py-1 flex items-center space-x-1">
            <Star className="w-3 h-3 text-yellow-400 fill-current" />
            <span className="text-xs font-medium text-white">{anime.score}</span>
          </div>
        )}
        
        {/* Add to Watchlist Button */}
        <button
          onClick={handleAddToWatchlist}
          className={`absolute top-2 right-2 p-2 rounded-full backdrop-blur-sm transition-all ${
            isInWatchlist
              ? 'bg-green-500/80 text-white'
              : 'bg-black/70 text-white hover:bg-primary/80'
          } opacity-0 group-hover:opacity-100`}
        >
          {isInWatchlist ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
        </button>
        
        {/* Content Overlay */}
        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <h3 className="font-semibold text-white text-sm mb-2 line-clamp-2">{anime.title}</h3>
          
          <div className="flex flex-wrap gap-1 mb-2">
            {anime.genres.slice(0, 2).map((genre) => (
              <Tag key={genre.name} variant="genre" size="xs">
                {genre.name}
              </Tag>
            ))}
          </div>
          
          {showDiscussion && (
            <div className="flex items-center space-x-1 text-xs text-white/80">
              <MessageSquare className="w-3 h-3" />
              <span>{Math.floor(Math.random() * 50) + 5} discussions</span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
