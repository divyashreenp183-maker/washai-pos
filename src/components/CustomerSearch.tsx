import React, { useState } from 'react';
import { Search, User, Phone, Mail, Plus, Star } from 'lucide-react';
import type { Customer } from '../types';

interface CustomerSearchProps {
  selectedCustomer: Customer | null;
  onSelectCustomer: (customer: Customer) => void;
}

const mockCustomers: Customer[] = [
  {
    id: '1',
    name: 'Rahul Sharma',
    phone: '+91 98765 43210',
    email: 'rahul.sharma@email.com',
    tier: 'gold',
    totalOrders: 45,
    totalSpent: 12500,
    averageOrderValue: 278,
    lastVisitDate: new Date('2024-04-28'),
    registrationDate: new Date('2023-01-15'),
    loyaltyPoints: 1250,
    churnRisk: 15
  },
  {
    id: '2',
    name: 'Priya Patel',
    phone: '+91 87654 32109',
    email: 'priya.p@email.com',
    tier: 'platinum',
    totalOrders: 89,
    totalSpent: 28900,
    averageOrderValue: 325,
    lastVisitDate: new Date('2024-04-29'),
    registrationDate: new Date('2022-06-20'),
    loyaltyPoints: 2890,
    churnRisk: 5
  },
  {
    id: '3',
    name: 'Amit Kumar',
    phone: '+91 76543 21098',
    tier: 'silver',
    totalOrders: 23,
    totalSpent: 5400,
    averageOrderValue: 235,
    lastVisitDate: new Date('2024-04-20'),
    registrationDate: new Date('2023-08-10'),
    loyaltyPoints: 540,
    churnRisk: 35
  }
];

export const CustomerSearch: React.FC<CustomerSearchProps> = ({
  selectedCustomer,
  onSelectCustomer
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isAddingNew, setIsAddingNew] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const filteredCustomers = mockCustomers.filter(customer =>
    customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    customer.phone.includes(searchQuery) ||
    customer.email?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCustomerSelect = (customer: Customer) => {
    onSelectCustomer(customer);
    setSearchQuery('');
    setShowResults(false);
  };

  const getTierColor = (tier: string) => {
    switch (tier) {
      case 'platinum': return 'bg-purple-100 text-purple-800';
      case 'gold': return 'bg-yellow-100 text-yellow-800';
      case 'silver': return 'bg-gray-100 text-gray-800';
      case 'bronze': return 'bg-orange-100 text-orange-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getChurnRiskColor = (risk: number) => {
    if (risk <= 20) return 'text-green-500';
    if (risk <= 50) return 'text-yellow-500';
    return 'text-red-500';
  };

  return (
    <div className="bg-surface rounded-card border border-surface-border p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-text-primary">Customer</h2>
        {!selectedCustomer && (
          <button
            onClick={() => setIsAddingNew(true)}
            className="text-accent hover:text-accent/90 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        )}
      </div>

      {selectedCustomer ? (
        <div className="bg-surface-light rounded-lg p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                <User className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="font-semibold text-text-primary">{selectedCustomer.name}</h3>
                <p className="text-sm text-text-secondary">{selectedCustomer.phone}</p>
                {selectedCustomer.email && (
                  <p className="text-xs text-text-muted">{selectedCustomer.email}</p>
                )}
              </div>
            </div>
            <button
              onClick={() => onSelectCustomer(null as any)}
              className="text-text-muted hover:text-text-secondary"
            >
              ×
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3 text-sm">
            <div>
              <p className="text-text-muted">Tier</p>
              <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTierColor(selectedCustomer.tier)}`}>
                {selectedCustomer.tier.charAt(0).toUpperCase() + selectedCustomer.tier.slice(1)}
              </span>
            </div>
            <div>
              <p className="text-text-muted">Loyalty Points</p>
              <p className="font-medium text-text-primary">{selectedCustomer.loyaltyPoints}</p>
            </div>
            <div>
              <p className="text-text-muted">Total Orders</p>
              <p className="font-medium text-text-primary">{selectedCustomer.totalOrders}</p>
            </div>
            <div>
              <p className="text-text-muted">Churn Risk</p>
              <p className={`font-medium ${getChurnRiskColor(selectedCustomer.churnRisk)}`}>
                {selectedCustomer.churnRisk}%
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
            <input
              type="text"
              placeholder="Search customer by name, phone, or email..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setShowResults(true);
              }}
              onFocus={() => setShowResults(true)}
              className="w-full pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted"
            />
          </div>

          {showResults && searchQuery && (
            <div className="absolute z-10 w-full mt-2 bg-surface border border-surface-border rounded-card shadow-lg max-h-64 overflow-y-auto">
              {filteredCustomers.length > 0 ? (
                filteredCustomers.map(customer => (
                  <div
                    key={customer.id}
                    onClick={() => handleCustomerSelect(customer)}
                    className="p-3 hover:bg-surface-light cursor-pointer border-b border-surface-border last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-text-primary">{customer.name}</p>
                        <p className="text-sm text-text-secondary">{customer.phone}</p>
                      </div>
                      <div className="text-right">
                        <span className={`inline-block px-2 py-1 text-xs rounded-full ${getTierColor(customer.tier)}`}>
                          {customer.tier}
                        </span>
                        <div className="flex items-center mt-1">
                          <Star className="w-3 h-3 text-yellow-500 mr-1" />
                          <span className="text-xs text-text-muted">{customer.loyaltyPoints} pts</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-4 text-center text-text-secondary">
                  <User className="w-8 h-8 mx-auto mb-2 text-text-muted" />
                  <p>No customers found</p>
                  <button
                    onClick={() => setIsAddingNew(true)}
                    className="mt-2 text-accent hover:text-accent/90 text-sm"
                  >
                    Add new customer
                  </button>
                </div>
              )}
            </div>
          )}

          {!searchQuery && (
            <div className="text-center py-8 text-text-muted">
              <User className="w-12 h-12 mx-auto mb-3" />
              <p>Search for a customer or add a new one</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
