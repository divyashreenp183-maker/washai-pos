import React, { useState } from 'react';
import { Search, Filter, Download, Package, AlertTriangle, TrendingUp, TrendingDown, RefreshCw, ShoppingCart, Truck } from 'lucide-react';
import type { InventoryItem, InventoryForecast, ReorderSuggestion } from '../types';

const mockInventory: InventoryItem[] = [
  {
    id: '1',
    sku: 'DET-001',
    name: 'Premium Detergent',
    description: 'High-quality liquid detergent for all fabrics',
    category: 'Cleaning Supplies',
    currentStock: 15,
    reorderThreshold: 20,
    reorderQuantity: 50,
    unitCost: 120,
    unitPrice: 180,
    supplier: 'CleanCo Supplies',
    lastRestocked: new Date('2024-04-15'),
    consumptionRate: 5.2,
    forecastedStockout: new Date('2024-05-03'),
    isActive: true
  },
  {
    id: '2',
    sku: 'SOFT-002',
    name: 'Fabric Softener',
    description: 'Rose scented fabric softener',
    category: 'Cleaning Supplies',
    currentStock: 120,
    reorderThreshold: 30,
    reorderQuantity: 40,
    unitCost: 80,
    unitPrice: 120,
    supplier: 'CleanCo Supplies',
    lastRestocked: new Date('2024-04-01'),
    consumptionRate: 2.1,
    isActive: true
  },
  {
    id: '3',
    sku: 'STAIN-003',
    name: 'Stain Remover',
    description: 'Professional strength stain remover',
    category: 'Cleaning Supplies',
    currentStock: 8,
    reorderThreshold: 15,
    reorderQuantity: 30,
    unitCost: 150,
    unitPrice: 220,
    supplier: 'ProClean Solutions',
    lastRestocked: new Date('2024-04-10'),
    consumptionRate: 3.8,
    forecastedStockout: new Date('2024-04-28'),
    isActive: true
  },
  {
    id: '4',
    sku: 'BAG-004',
    name: 'Laundry Bags',
    description: 'Reusable mesh laundry bags',
    category: 'Accessories',
    currentStock: 45,
    reorderThreshold: 25,
    reorderQuantity: 100,
    unitCost: 40,
    unitPrice: 80,
    supplier: 'BagCo Industries',
    lastRestocked: new Date('2024-04-20'),
    consumptionRate: 1.5,
    isActive: true
  },
  {
    id: '5',
    sku: 'HANG-005',
    name: 'Wooden Hangers',
    description: 'Premium wooden hangers for dry cleaning',
    category: 'Accessories',
    currentStock: 200,
    reorderThreshold: 100,
    reorderQuantity: 500,
    unitCost: 15,
    unitPrice: 30,
    supplier: 'HangerMaster',
    lastRestocked: new Date('2024-04-05'),
    consumptionRate: 8.3,
    isActive: true
  }
];

const mockForecasts: InventoryForecast[] = [
  {
    itemId: '1',
    currentStock: 15,
    forecastedDemand: 25,
    stockoutDate: new Date('2024-05-03'),
    recommendedAction: 'reorder-now',
    confidence: 92
  },
  {
    itemId: '3',
    currentStock: 8,
    forecastedDemand: 15,
    stockoutDate: new Date('2024-04-28'),
    recommendedAction: 'reorder-now',
    confidence: 88
  }
];

const mockReorderSuggestions: ReorderSuggestion[] = [
  {
    itemId: '1',
    itemName: 'Premium Detergent',
    suggestedQuantity: 50,
    urgency: 'high',
    reason: 'Stock will run out in 3 days based on current consumption rate',
    estimatedCost: 6000
  },
  {
    itemId: '3',
    itemName: 'Stain Remover',
    suggestedQuantity: 30,
    urgency: 'high',
    reason: 'Critical stock level - immediate reorder required',
    estimatedCost: 4500
  }
];

export const Inventory: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getStockStatus = (item: InventoryItem) => {
    if (item.currentStock <= item.reorderThreshold) return 'critical';
    if (item.currentStock <= item.reorderThreshold * 1.5) return 'low';
    return 'normal';
  };

  const getStockStatusColor = (status: string) => {
    switch (status) {
      case 'critical': return 'text-red-500';
      case 'low': return 'text-yellow-500';
      case 'normal': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getStockStatusBg = (status: string) => {
    switch (status) {
      case 'critical': return 'bg-red-100';
      case 'low': return 'bg-yellow-100';
      case 'normal': return 'bg-green-100';
      default: return 'bg-gray-100';
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getDaysUntilStockout = (stockoutDate?: Date) => {
    if (!stockoutDate) return null;
    const today = new Date();
    const diffTime = stockoutDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const filteredInventory = mockInventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.sku.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    const matchesStatus = statusFilter === 'all' || getStockStatus(item) === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const totalItems = filteredInventory.length;
  const criticalItems = filteredInventory.filter(item => getStockStatus(item) === 'critical').length;
  const totalValue = filteredInventory.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Smart Inventory</h1>
        <p className="text-text-secondary">AI-powered inventory management and forecasting</p>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <Package className="w-6 h-6 text-accent" />
            </div>
            <span className="text-2xl font-bold text-accent">{totalItems}</span>
          </div>
          <h3 className="font-semibold text-text-primary">Total Items</h3>
          <p className="text-sm text-text-secondary">In inventory</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <span className="text-2xl font-bold text-red-500">{criticalItems}</span>
          </div>
          <h3 className="font-semibold text-text-primary">Critical Stock</h3>
          <p className="text-sm text-text-secondary">Needs immediate reorder</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-2xl font-bold text-green-500">₹{totalValue.toLocaleString()}</span>
          </div>
          <h3 className="font-semibold text-text-primary">Total Value</h3>
          <p className="text-sm text-text-secondary">Current inventory value</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <Truck className="w-6 h-6 text-purple-500" />
            </div>
            <span className="text-2xl font-bold text-purple-500">{mockReorderSuggestions.length}</span>
          </div>
          <h3 className="font-semibold text-text-primary">Reorder Suggestions</h3>
          <p className="text-sm text-text-secondary">AI recommendations</p>
        </div>
      </div>

      {/* Reorder Suggestions */}
      {mockReorderSuggestions.length > 0 && (
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <h2 className="text-lg font-semibold text-text-primary mb-4">AI Reorder Suggestions</h2>
          <div className="space-y-3">
            {mockReorderSuggestions.map((suggestion, index) => (
              <div key={index} className="bg-surface-light rounded-lg p-4 border-l-4 border-red-500">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-medium text-text-primary">{suggestion.itemName}</h3>
                      <span className={`px-2 py-1 text-xs rounded-full ${getUrgencyColor(suggestion.urgency)}`}>
                        {suggestion.urgency.charAt(0).toUpperCase() + suggestion.urgency.slice(1)} Priority
                      </span>
                    </div>
                    <p className="text-sm text-text-secondary mb-2">{suggestion.reason}</p>
                    <div className="flex items-center space-x-4 text-sm">
                      <span className="text-text-muted">Suggested Qty: <span className="font-medium text-text-primary">{suggestion.suggestedQuantity}</span></span>
                      <span className="text-text-muted">Est. Cost: <span className="font-medium text-accent">₹{suggestion.estimatedCost.toLocaleString()}</span></span>
                    </div>
                  </div>
                  <button className="px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors text-sm">
                    Order Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-surface rounded-card border border-surface-border p-4">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search inventory..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted"
              />
            </div>
            
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="px-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
            >
              <option value="all">All Categories</option>
              <option value="Cleaning Supplies">Cleaning Supplies</option>
              <option value="Accessories">Accessories</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
            >
              <option value="all">All Status</option>
              <option value="normal">Normal Stock</option>
              <option value="low">Low Stock</option>
              <option value="critical">Critical Stock</option>
            </select>
          </div>

          <div className="flex space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 bg-surface-light border border-surface-border text-text-primary rounded-lg hover:bg-surface-border transition-colors">
              <RefreshCw className="w-4 h-4" />
              <span>Refresh</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
              <Download className="w-4 h-4" />
              <span>Export</span>
            </button>
          </div>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="bg-surface rounded-card border border-surface-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-light border-b border-surface-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  SKU
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Item
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Consumption
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Forecast
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Value
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {filteredInventory.map((item) => {
                const stockStatus = getStockStatus(item);
                const daysUntilStockout = getDaysUntilStockout(item.forecastedStockout);
                
                return (
                  <tr key={item.id} className="hover:bg-surface-light transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm font-mono text-text-primary">{item.sku}</span>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-text-primary">{item.name}</p>
                        <p className="text-xs text-text-muted">{item.description}</p>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className="text-sm text-text-secondary">{item.category}</span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <span className="font-medium text-text-primary">{item.currentStock}</span>
                        <span className="text-text-muted mx-1">/</span>
                        <span className="text-text-muted">{item.reorderThreshold}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-block px-2 py-1 text-xs rounded-full ${getStockStatusBg(stockStatus)} ${getStockStatusColor(stockStatus)}`}>
                        {stockStatus.charAt(0).toUpperCase() + stockStatus.slice(1)}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <span className="text-text-primary">{item.consumptionRate}</span>
                        <span className="text-text-muted text-xs">/day</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {daysUntilStockout !== null ? (
                        <div className="text-sm">
                          <span className={`font-medium ${daysUntilStockout <= 3 ? 'text-red-500' : daysUntilStockout <= 7 ? 'text-yellow-500' : 'text-green-500'}`}>
                            {daysUntilStockout} days
                          </span>
                        </div>
                      ) : (
                        <span className="text-sm text-text-muted">N/A</span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm">
                        <span className="font-medium text-text-primary">₹{(item.currentStock * item.unitPrice).toLocaleString()}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <button className="text-accent hover:text-accent/90 transition-colors">
                        <ShoppingCart className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
