'use client';

import { Progress } from './Progress';

interface WatchlistTrackerProps {
  progress: number;
  total: number;
  variant?: 'progressIndicator';
}

export function WatchlistTracker({ progress, total, variant }: WatchlistTrackerProps) {
  const percentage = (progress / total) * 100;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-sm">
        <span className="text-textSecondary">Progress</span>
        <span className="text-textPrimary font-medium">
          {progress} / {total} episodes
        </span>
      </div>
      <Progress value={percentage} className="h-2" />
      <div className="text-xs text-textSecondary">
        {Math.round(percentage)}% complete
      </div>
    </div>
  );
}
