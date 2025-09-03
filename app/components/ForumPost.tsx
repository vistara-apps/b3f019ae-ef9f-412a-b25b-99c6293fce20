'use client';

import { MessageSquare, Heart, Clock, Tag as TagIcon } from 'lucide-react';
import { Tag } from './Tag';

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

interface ForumPostProps {
  thread: ForumThread;
  variant?: 'withAvatar' | 'reply';
}

export function ForumPost({ thread, variant = 'withAvatar' }: ForumPostProps) {
  const timeAgo = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours}h ago`;
    return `${Math.floor(diffInHours / 24)}d ago`;
  };

  return (
    <div className="glass-effect rounded-lg p-6 hover:border-primary/30 transition-all cursor-pointer">
      {/* Header */}
      <div className="flex items-start space-x-4 mb-4">
        {variant === 'withAvatar' && (
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center text-white text-lg flex-shrink-0">
            {thread.author.avatar}
          </div>
        )}
        
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-2 mb-1">
            <span className="font-semibold text-textPrimary">{thread.author.username}</span>
            <span className="text-textSecondary">•</span>
            <div className="flex items-center space-x-1 text-textSecondary text-sm">
              <Clock className="w-3 h-3" />
              <span>{timeAgo(thread.createdAt)}</span>
            </div>
          </div>
          
          {thread.animeTitle && (
            <div className="text-sm text-accent mb-2">
              in {thread.animeTitle}
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="mb-4">
        <h3 className="font-semibold text-textPrimary text-lg mb-2 line-clamp-2">
          {thread.title}
        </h3>
        <p className="text-textSecondary line-clamp-3">
          {thread.content}
        </p>
      </div>

      {/* Tags */}
      {thread.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {thread.tags.map((tag) => (
            <Tag key={tag} variant="genre" size="sm">
              {tag}
            </Tag>
          ))}
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button className="flex items-center space-x-2 text-textSecondary hover:text-primary transition-colors">
            <MessageSquare className="w-4 h-4" />
            <span className="text-sm">{thread.replies}</span>
          </button>
          
          <button className="flex items-center space-x-2 text-textSecondary hover:text-red-400 transition-colors">
            <Heart className="w-4 h-4" />
            <span className="text-sm">{thread.likes}</span>
          </button>
        </div>

        <button className="text-sm text-primary hover:text-primary/80 font-medium">
          Join Discussion
        </button>
      </div>
    </div>
  );
}
