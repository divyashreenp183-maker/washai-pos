import React from 'react';
import { MessageCircle, Bell, Search, User } from 'lucide-react';

interface TopBarProps {
  onToggleChat: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({ onToggleChat }) => {
  return (
    <div className="h-16 bg-surface border-b border-surface-border flex items-center justify-between px-6">
      <div className="flex items-center space-x-4 flex-1">
        <div className="relative max-w-md flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-muted" />
          <input
            type="text"
            placeholder="Search orders, customers..."
            className="w-full pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted"
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        <button
          onClick={onToggleChat}
          className="relative p-2 text-text-secondary hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors"
        >
          <MessageCircle className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
        </button>
        
        <button className="relative p-2 text-text-secondary hover:text-text-primary hover:bg-surface-light rounded-lg transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>
        
        <div className="flex items-center space-x-3 pl-4 border-l border-surface-border">
          <div className="text-right">
            <p className="text-sm font-medium text-text-primary">Admin</p>
            <p className="text-xs text-text-secondary">Manager</p>
          </div>
          <div className="w-10 h-10 bg-accent rounded-full flex items-center justify-center">
            <User className="w-6 h-6 text-white" />
          </div>
        </div>
      </div>
    </div>
  );
};
