import React from 'react';
import { cn } from '../lib/utils';

interface PlatformToggleProps {
  label: string;
  status: 'connected' | 'disconnected';
  onToggle: () => void;
  description: string;
}

export const PlatformToggle = ({ label, status, onToggle, description }: PlatformToggleProps) => {
  return (
    <div className="flex items-start justify-between p-4 bg-black/20 rounded-xl border border-white/5">
      <div className="space-y-1 pr-4">
        <div className="flex items-center gap-2">
          <span className="font-bold">{label}</span>
          <span className={cn(
            "text-[10px] px-2 py-0.5 rounded-full font-bold",
            status === 'connected' ? "bg-green-500/20 text-green-400" : "bg-white/10 text-gray-400"
          )}>
            {status === 'connected' ? '연동됨' : '미연동'}
          </span>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">{description}</p>
      </div>
      <button
        onClick={onToggle}
        className={cn(
          "shrink-0 px-4 py-2 rounded-lg text-xs font-bold transition-all",
          status === 'connected' 
            ? "bg-white/10 hover:bg-red-500/20 hover:text-red-400" 
            : "bg-primary text-background hover:neon-glow-primary"
        )}
      >
        {status === 'connected' ? '연동 해제' : '연동하기'}
      </button>
    </div>
  );
};
