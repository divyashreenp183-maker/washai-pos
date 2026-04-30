import React, { useState } from 'react';
import { Search, Filter, Download, Mail, Phone, Calendar, TrendingUp, TrendingDown, AlertTriangle, MessageSquare, Star, Crown, Award } from 'lucide-react';
import type { Customer, ChurnAnalysis } from '../types';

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
    churnRisk: 15,
    retentionMessage: 'Thank you for being a loyal customer! Here\'s a 10% discount on your next dry cleaning service.'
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
    churnRisk: 5,
    retentionMessage: 'Our valued platinum member! Enjoy priority service and exclusive discounts this month.'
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
    churnRisk: 35,
    retentionMessage: 'We miss you! Here\'s a special offer to get you back - 20% off your next 3 orders.'
  },
  {
    id: '4',
    name: 'Sneha Reddy',
    phone: '+91 65432 10987',
    email: 'sneha.r@email.com',
    tier: 'bronze',
    totalOrders: 8,
    totalSpent: 1200,
    averageOrderValue: 150,
    lastVisitDate: new Date('2024-03-15'),
    registrationDate: new Date('2024-01-20'),
    loyaltyPoints: 120,
    churnRisk: 65,
    retentionMessage: 'Welcome back! Upgrade to our premium wash service and get 25% off.'
  },
  {
    id: '5',
    name: 'Vikram Singh',
    phone: '+91 54321 09876',
    tier: 'gold',
    totalOrders: 56,
    totalSpent: 15600,
    averageOrderValue: 279,
    lastVisitDate: new Date('2024-04-27'),
    registrationDate: new Date('2022-11-10'),
    loyaltyPoints: 1560,
    churnRisk: 12,
    retentionMessage: 'Your loyalty means everything to us! Enjoy a complimentary iron service with your next order.'
  }
];

export const Customers: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState<string>('all');
  const [riskFilter, setRiskFilter] = useState<string>('all');

  const getTierIcon = (tier: string) => {
    switch (tier) {
      case 'platinum': return <Crown className="w-4 h-4" />;
      case 'gold': return <Award className="w-4 h-4" />;
      case 'silver': return <Star className="w-4 h-4" />;
      case 'bronze': return <Star className="w-4 h-4" />;
      default: return <Star className="w-4 h-4" />;
    }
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
    if (risk <= 40) return 'text-yellow-500';
    if (risk <= 60) return 'text-orange-500';
    return 'text-red-500';
  };

  const getChurnRiskBg = (risk: number) => {
    if (risk <= 20) return 'bg-green-100';
    if (risk <= 40) return 'bg-yellow-100';
    if (risk <= 60) return 'bg-orange-100';
    return 'bg-red-100';
  };

  const getDaysSinceLastVisit = (lastVisit: Date) => {
    const today = new Date();
    const diffTime = Math.abs(today.getTime() - lastVisit.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const filteredCustomers = mockCustomers.filter(customer => {
    const matchesSearch = customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         customer.phone.includes(searchQuery) ||
                         customer.email?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = tierFilter === 'all' || customer.tier === tierFilter;
    
    let matchesRisk = true;
    if (riskFilter === 'low') matchesRisk = customer.churnRisk <= 20;
    else if (riskFilter === 'medium') matchesRisk = customer.churnRisk > 20 && customer.churnRisk <= 60;
    else if (riskFilter === 'high') matchesRisk = customer.churnRisk > 60;
    
    return matchesSearch && matchesTier && matchesRisk;
  });

  const totalCustomers = filteredCustomers.length;
  const avgChurnRisk = filteredCustomers.reduce((sum, c) => sum + c.churnRisk, 0) / totalCustomers;
  const highRiskCustomers = filteredCustomers.filter(c => c.churnRisk > 60).length;

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Customer Intelligence</h1>
        <p className="text-text-secondary">Manage customers and analyze churn risk with AI insights</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Mail className="w-6 h-6 text-accent" />
            </div>
            <span className="text-2xl font-bold text-accent">{totalCustomers}</span>
          </div>
          <h3 className="font-semibold text-text-primary">Total Customers</h3>
          <p className="text-sm text-text-secondary">Active accounts</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
            </div>
            <span className="text-2xl font-bold text-yellow-500">{highRiskCustomers}</span>
          </div>
          <h3 className="font-semibold text-text-primary">High Risk</h3>
          <p className="text-sm text-text-secondary">Churn risk &gt; 60%</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <TrendingDown className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-2xl font-bold text-green-500">{Math.round(avgChurnRisk)}%</span>
          </div>
          <h3 className="font-semibold text-text-primary">Avg Churn Risk</h3>
          <p className="text-sm text-text-secondary">Across all customers</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Crown className="w-6 h-6 text-purple-500" />
            </div>
            <span className="text-2xl font-bold text-purple-500">
              {filteredCustomers.filter(c => c.tier === 'platinum' || c.tier === 'gold').length}
            </span>
          </div>
          <h3 className="font-semibold text-text-primary">Premium</h3>
          <p className="text-sm text-text-secondary">Gold & Platinum members</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-card border border-surface-border p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search customers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted"
              />
            </div>
            
            <select
              value={tierFilter}
              onChange={(e) => setTierFilter(e.target.value)}
              className="px-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
            >
              <option value="all">All Tiers</option>
              <option value="bronze">Bronze</option>
              <option value="silver">Silver</option>
              <option value="gold">Gold</option>
              <option value="platinum">Platinum</option>
            </select>

            <select
              value={riskFilter}
              onChange={(e) => setRiskFilter(e.target.value)}
              className="px-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
            >
              <option value="all">All Risk Levels</option>
              <option value="low">Low (0-20%)</option>
              <option value="medium">Medium (21-60%)</option>
              <option value="high">High (60%+)</option>
            </select>
          </div>

          <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Customers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredCustomers.map((customer) => (
          <div key={customer.id} className="bg-surface rounded-card border border-surface-border p-6 hover:shadow-lg transition-shadow">
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-lg font-bold text-white">
                    {customer.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <h3 className="font-semibold text-text-primary">{customer.name}</h3>
                  <p className="text-sm text-text-secondary">{customer.phone}</p>
                </div>
              </div>
              <div className="flex items-center space-x-1">
                {getTierIcon(customer.tier)}
                <span className={`px-2 py-1 text-xs rounded-full ${getTierColor(customer.tier)}`}>
                  {customer.tier.charAt(0).toUpperCase() + customer.tier.slice(1)}
                </span>
              </div>
            </div>

            {/* Contact Info */}
            {customer.email && (
              <div className="flex items-center space-x-2 text-sm text-text-muted mb-4">
                <Mail className="w-4 h-4" />
                <span>{customer.email}</span>
              </div>
            )}

            {/* Stats */}
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-text-muted">Total Orders</p>
                <p className="font-semibold text-text-primary">{customer.totalOrders}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Total Spent</p>
                <p className="font-semibold text-text-primary">₹{customer.totalSpent.toLocaleString()}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Avg Order Value</p>
                <p className="font-semibold text-text-primary">₹{customer.averageOrderValue}</p>
              </div>
              <div>
                <p className="text-xs text-text-muted">Loyalty Points</p>
                <p className="font-semibold text-text-primary">{customer.loyaltyPoints}</p>
              </div>
            </div>

            {/* Churn Risk */}
            <div className={`rounded-lg p-3 mb-4 ${getChurnRiskBg(customer.churnRisk)}`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Churn Risk</span>
                <span className={`font-bold ${getChurnRiskColor(customer.churnRisk)}`}>
                  {customer.churnRisk}%
                </span>
              </div>
              <div className="w-full bg-white/30 rounded-full h-2">
                <div
                  className={`h-2 rounded-full transition-all duration-300 ${
                    customer.churnRisk <= 20 ? 'bg-green-500' :
                    customer.churnRisk <= 40 ? 'bg-yellow-500' :
                    customer.churnRisk <= 60 ? 'bg-orange-500' : 'bg-red-500'
                  }`}
                  style={{ width: `${customer.churnRisk}%` }}
                ></div>
              </div>
            </div>

            {/* Last Visit */}
            <div className="flex items-center justify-between text-sm mb-4">
              <div className="flex items-center space-x-2 text-text-muted">
                <Calendar className="w-4 h-4" />
                <span>Last visit: {getDaysSinceLastVisit(customer.lastVisitDate)} days ago</span>
              </div>
            </div>

            {/* Retention Message */}
            {customer.retentionMessage && (
              <div className="bg-surface-light rounded-lg p-3 mb-4">
                <div className="flex items-start space-x-2">
                  <MessageSquare className="w-4 h-4 text-accent mt-0.5" />
                  <div>
                    <p className="text-xs font-medium text-text-primary mb-1">AI Retention Message</p>
                    <p className="text-xs text-text-secondary">{customer.retentionMessage}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex space-x-2">
              <button className="flex-1 px-3 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors text-sm">
                Send Message
              </button>
              <button className="flex-1 px-3 py-2 bg-surface-light border border-surface-border text-text-primary rounded-lg hover:bg-surface-border transition-colors text-sm">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
