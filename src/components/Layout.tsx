import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { TopBar } from './TopBar';
import { AIChat } from './AIChat';

export const Layout: React.FC = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-text-primary">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar />
        
        {/* Main Content */}
        <div className="flex-1 flex">
          <div className="flex-1">
            <TopBar onToggleChat={() => setIsChatOpen(!isChatOpen)} />
            <main className="p-6">
              <Outlet />
            </main>
          </div>
          
          {/* AI Chat Sidebar */}
          <div className={`transition-all duration-300 ${isChatOpen ? 'w-96' : 'w-0'} overflow-hidden`}>
            <AIChat isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
          </div>
        </div>
      </div>
    </div>
  );
};
