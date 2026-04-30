import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  ShoppingCart, 
  Receipt, 
  BarChart3, 
  Brain, 
  Users, 
  Camera, 
  Package,
  Home
} from 'lucide-react';

const navigation = [
  { name: 'New Order', href: '/', icon: ShoppingCart },
  { name: 'Orders', href: '/orders', icon: Receipt },
  { name: 'Dashboard', href: '/dashboard', icon: BarChart3 },
  { name: 'AI Insights', href: '/insights', icon: Brain },
  { name: 'Customers', href: '/customers', icon: Users },
  { name: 'Garment AI', href: '/garment-ai', icon: Camera },
  { name: 'Inventory', href: '/inventory', icon: Package },
];

export const Sidebar: React.FC = () => {
  return (
    <div className="w-64 bg-surface border-r border-surface-border min-h-screen">
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-8">
          <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
            <Home className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">WashAI</h1>
            <p className="text-xs text-text-secondary">Smart Laundry POS</p>
          </div>
        </div>
        
        <nav className="space-y-1">
          {navigation.map((item) => (
            <NavLink
              key={item.name}
              to={item.href}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                  isActive
                    ? 'bg-accent text-white'
                    : 'text-text-secondary hover:bg-surface-light hover:text-text-primary'
                }`
              }
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </NavLink>
          ))}
        </nav>
      </div>
      
      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-surface-border">
        <div className="bg-gradient-to-r from-accent to-purple-600 rounded-lg p-4">
          <p className="text-white text-sm font-medium mb-1">AI Assistant</p>
          <p className="text-white/80 text-xs">Get instant help with orders, customers, and insights</p>
        </div>
      </div>
    </div>
  );
};
