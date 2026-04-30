import React from 'react';
import { Brain, AlertTriangle, TrendingUp, Cloud, Wrench, Package, ArrowRight, RefreshCw } from 'lucide-react';
import type { AIInsight } from '../types';

const mockInsights: AIInsight[] = [
  {
    id: '1',
    type: 'inventory',
    title: 'Detergent Stock Running Low',
    description: 'Current detergent stock will run out in 3 days based on current usage patterns. Consider reordering soon.',
    priority: 'high',
    actionable: true,
    createdAt: new Date('2024-04-30T08:30:00'),
    data: {
      currentStock: 15,
      reorderThreshold: 20,
      forecastedStockout: new Date('2024-05-03')
    }
  },
  {
    id: '2',
    type: 'upsell',
    title: 'Premium Service Opportunity',
    description: '5 customers with gold/platinum tier are due for their regular wash. Suggest dry clean upgrade.',
    priority: 'medium',
    actionable: true,
    createdAt: new Date('2024-04-30T09:15:00'),
    data: {
      customerCount: 5,
      potentialRevenue: 1200,
      suggestedService: 'dry-clean'
    }
  },
  {
    id: '3',
    type: 'weather',
    title: 'Rain Expected Tomorrow',
    description: 'Weather forecast predicts heavy rain. Expect 40% increase in wash and dry clean orders.',
    priority: 'medium',
    actionable: true,
    createdAt: new Date('2024-04-30T07:00:00'),
    data: {
      weatherCondition: 'heavy_rain',
      expectedIncrease: 40,
      confidence: 85
    }
  },
  {
    id: '4',
    type: 'maintenance',
    title: 'Washer 2 Vibration Anomaly',
    description: 'Unusual vibration patterns detected in Washer 2. Schedule maintenance check to prevent breakdown.',
    priority: 'high',
    actionable: true,
    createdAt: new Date('2024-04-30T10:45:00'),
    data: {
      machineId: '2',
      vibrationLevel: 0.85,
      normalRange: [0.2, 0.6],
      urgency: 'immediate'
    }
  },
  {
    id: '5',
    type: 'inventory',
    title: 'Fabric Softener Overstocked',
    description: 'Current fabric softener stock is 3x normal levels. Consider pausing next order.',
    priority: 'low',
    actionable: true,
    createdAt: new Date('2024-04-30T06:20:00'),
    data: {
      currentStock: 120,
      normalLevel: 40,
      overstockPercentage: 200
    }
  }
];

export const AIInsights: React.FC = () => {
  const getInsightIcon = (type: string) => {
    switch (type) {
      case 'inventory': return <Package className="w-5 h-5" />;
      case 'upsell': return <TrendingUp className="w-5 h-5" />;
      case 'weather': return <Cloud className="w-5 h-5" />;
      case 'maintenance': return <Wrench className="w-5 h-5" />;
      default: return <Brain className="w-5 h-5" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-red-500 bg-red-50 dark:bg-red-900/20';
      case 'medium': return 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20';
      case 'low': return 'border-green-500 bg-green-50 dark:bg-green-900/20';
      default: return 'border-gray-500 bg-gray-50 dark:bg-gray-900/20';
    }
  };

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200';
      case 'medium': return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200';
      case 'low': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-200';
    }
  };

  const handleAction = (insight: AIInsight) => {
    console.log('Taking action on insight:', insight.id);
    // In real app, this would trigger appropriate actions
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">AI Insights</h1>
        <p className="text-text-secondary">Intelligent predictions and recommendations for your business</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-500" />
            </div>
            <span className="text-2xl font-bold text-red-500">2</span>
          </div>
          <h3 className="font-semibold text-text-primary">High Priority</h3>
          <p className="text-sm text-text-secondary">Requires immediate attention</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <Brain className="w-6 h-6 text-yellow-500" />
            </div>
            <span className="text-2xl font-bold text-yellow-500">2</span>
          </div>
          <h3 className="font-semibold text-text-primary">Medium Priority</h3>
          <p className="text-sm text-text-secondary">Should address today</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-green-500" />
            </div>
            <span className="text-2xl font-bold text-green-500">1</span>
          </div>
          <h3 className="font-semibold text-text-primary">Low Priority</h3>
          <p className="text-sm text-text-secondary">Can wait</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <RefreshCw className="w-6 h-6 text-accent" />
            </div>
            <span className="text-2xl font-bold text-accent">5</span>
          </div>
          <h3 className="font-semibold text-text-primary">Total Insights</h3>
          <p className="text-sm text-text-secondary">Active recommendations</p>
        </div>
      </div>

      {/* Insights List */}
      <div className="space-y-4">
        {mockInsights.map((insight) => (
          <div
            key={insight.id}
            className={`bg-surface rounded-card border-l-4 border-surface-border p-6 hover:shadow-lg transition-shadow ${getPriorityColor(insight.priority)}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4 flex-1">
                <div className="w-12 h-12 bg-surface-light rounded-lg flex items-center justify-center flex-shrink-0">
                  {getInsightIcon(insight.type)}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-text-primary">{insight.title}</h3>
                    <span className={`px-2 py-1 text-xs rounded-full ${getPriorityBadgeColor(insight.priority)}`}>
                      {insight.priority.charAt(0).toUpperCase() + insight.priority.slice(1)}
                    </span>
                    <span className="px-2 py-1 text-xs rounded-full bg-surface-light text-text-secondary">
                      {insight.type.charAt(0).toUpperCase() + insight.type.slice(1).replace('-', ' ')}
                    </span>
                  </div>
                  
                  <p className="text-text-secondary mb-3">{insight.description}</p>
                  
                  {/* Additional Data Display */}
                  {insight.data && (
                    <div className="bg-surface-light rounded-lg p-3 mb-3">
                      {insight.type === 'inventory' && (
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-text-muted">Current Stock:</span>
                            <span className="ml-2 font-medium text-text-primary">{insight.data.currentStock} units</span>
                          </div>
                          <div>
                            <span className="text-text-muted">Reorder At:</span>
                            <span className="ml-2 font-medium text-text-primary">{insight.data.reorderThreshold} units</span>
                          </div>
                        </div>
                      )}
                      
                      {insight.type === 'upsell' && (
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-text-muted">Customers:</span>
                            <span className="ml-2 font-medium text-text-primary">{insight.data.customerCount}</span>
                          </div>
                          <div>
                            <span className="text-text-muted">Potential Revenue:</span>
                            <span className="ml-2 font-medium text-green-500">₹{insight.data.potentialRevenue}</span>
                          </div>
                        </div>
                      )}
                      
                      {insight.type === 'weather' && (
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-text-muted">Expected Increase:</span>
                            <span className="ml-2 font-medium text-text-primary">{insight.data.expectedIncrease}%</span>
                          </div>
                          <div>
                            <span className="text-text-muted">Confidence:</span>
                            <span className="ml-2 font-medium text-text-primary">{insight.data.confidence}%</span>
                          </div>
                        </div>
                      )}
                      
                      {insight.type === 'maintenance' && (
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-text-muted">Machine:</span>
                            <span className="ml-2 font-medium text-text-primary">Washer {insight.data.machineId}</span>
                          </div>
                          <div>
                            <span className="text-text-muted">Urgency:</span>
                            <span className="ml-2 font-medium text-red-500">{insight.data.urgency}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <p className="text-xs text-text-muted">
                      Generated {insight.createdAt.toLocaleString()}
                    </p>
                    
                    {insight.actionable && (
                      <button
                        onClick={() => handleAction(insight)}
                        className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors"
                      >
                        <span>Take Action</span>
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
