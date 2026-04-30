import React from 'react';
import { Plus, Clock, IndianRupee } from 'lucide-react';
import type { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onAddToCart: () => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAddToCart }) => {
  return (
    <div className="bg-surface-light border border-surface-border rounded-card p-4 hover:border-accent transition-all duration-200 group">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <div className="flex items-center space-x-2 mb-1">
            <span className="text-2xl">{service.icon}</span>
            <h3 className="font-semibold text-text-primary">{service.name}</h3>
          </div>
          <p className="text-sm text-text-secondary mb-2">{service.description}</p>
          <div className="flex items-center space-x-4 text-xs text-text-muted">
            <div className="flex items-center space-x-1">
              <Clock className="w-3 h-3" />
              <span>{service.estimatedTime} min</span>
            </div>
            <div className="flex items-center space-x-1">
              <IndianRupee className="w-3 h-3" />
              <span>{service.basePrice}</span>
            </div>
          </div>
        </div>
      </div>
      
      <button
        onClick={onAddToCart}
        className="w-full bg-accent text-white py-2 px-4 rounded-lg hover:bg-accent/90 transition-colors flex items-center justify-center space-x-2 group-hover:scale-105 transform duration-200"
      >
        <Plus className="w-4 h-4" />
        <span>Add to Cart</span>
      </button>
    </div>
  );
};
