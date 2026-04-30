import React from 'react';
import { IndianRupee, ShoppingCart, Users, Clock, TrendingUp, TrendingDown, Activity, AlertCircle } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import type { DashboardStats, HourlyRevenue, ServiceRevenue, MachineStatus } from '../types';

const mockStats: DashboardStats = {
  totalRevenue: 45890,
  todayRevenue: 3240,
  totalOrders: 156,
  todayOrders: 12,
  averageOrderValue: 294,
  machineUtilization: 78,
  activeCustomers: 89,
  pendingOrders: 8
};

const hourlyRevenueData: HourlyRevenue[] = [
  { hour: 8, revenue: 450, orders: 2 },
  { hour: 9, revenue: 890, orders: 4 },
  { hour: 10, revenue: 1250, orders: 6 },
  { hour: 11, revenue: 680, orders: 3 },
  { hour: 12, revenue: 320, orders: 1 },
  { hour: 13, revenue: 540, orders: 2 },
  { hour: 14, revenue: 780, orders: 4 },
  { hour: 15, revenue: 920, orders: 5 },
  { hour: 16, revenue: 450, orders: 2 },
  { hour: 17, revenue: 680, orders: 3 },
  { hour: 18, revenue: 290, orders: 1 }
];

const serviceRevenueData: ServiceRevenue[] = [
  { serviceName: 'Regular Wash', revenue: 15420, orderCount: 52, percentage: 35 },
  { serviceName: 'Dry Clean', revenue: 12890, orderCount: 38, percentage: 29 },
  { serviceName: 'Express Wash', revenue: 8960, orderCount: 28, percentage: 20 },
  { serviceName: 'Iron & Press', revenue: 5420, orderCount: 24, percentage: 12 },
  { serviceName: 'Stain Removal', revenue: 3200, orderCount: 14, percentage: 4 }
];

const COLORS = ['#4F8EF7', '#8B5CF6', '#EC4899', '#F59E0B', '#10B981'];

const machineStatuses: MachineStatus[] = [
  { id: '1', name: 'Washer 1', type: 'washer', status: 'running', currentCycleTime: 25, estimatedCompletion: new Date(Date.now() + 25 * 60000), utilization: 85 },
  { id: '2', name: 'Washer 2', type: 'washer', status: 'idle', utilization: 45 },
  { id: '3', name: 'Dryer 1', type: 'dryer', status: 'running', currentCycleTime: 40, estimatedCompletion: new Date(Date.now() + 40 * 60000), utilization: 92 },
  { id: '4', name: 'Iron Press 1', type: 'iron', status: 'maintenance', utilization: 0 }
];

export const Dashboard: React.FC = () => {
  const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const getMachineStatusColor = (status: string) => {
    switch (status) {
      case 'running': return 'text-green-500';
      case 'idle': return 'text-yellow-500';
      case 'maintenance': return 'text-red-500';
      case 'error': return 'text-red-600';
      default: return 'text-gray-500';
    }
  };

  const getMachineStatusBg = (status: string) => {
    switch (status) {
      case 'running': return 'bg-green-100';
      case 'idle': return 'bg-yellow-100';
      case 'maintenance': return 'bg-red-100';
      case 'error': return 'bg-red-200';
      default: return 'bg-gray-100';
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Dashboard</h1>
        <p className="text-text-secondary">Real-time business overview and analytics</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
              <IndianRupee className="w-6 h-6 text-accent" />
            </div>
            <div className="flex items-center text-green-500 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              12%
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary">₹{mockStats.todayRevenue.toLocaleString()}</h3>
          <p className="text-sm text-text-secondary">Today's Revenue</p>
          <p className="text-xs text-text-muted mt-1">Total: ₹{mockStats.totalRevenue.toLocaleString()}</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-purple-500/10 rounded-lg flex items-center justify-center">
              <ShoppingCart className="w-6 h-6 text-purple-500" />
            </div>
            <div className="flex items-center text-green-500 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              8%
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary">{mockStats.todayOrders}</h3>
          <p className="text-sm text-text-secondary">Today's Orders</p>
          <p className="text-xs text-text-muted mt-1">Total: {mockStats.totalOrders}</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <div className="flex items-center text-green-500 text-sm">
              <TrendingUp className="w-4 h-4 mr-1" />
              5%
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary">{mockStats.activeCustomers}</h3>
          <p className="text-sm text-text-secondary">Active Customers</p>
          <p className="text-xs text-text-muted mt-1">Avg order: ₹{mockStats.averageOrderValue}</p>
        </div>

        <div className="bg-surface rounded-card border border-surface-border p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="w-12 h-12 bg-yellow-500/10 rounded-lg flex items-center justify-center">
              <Activity className="w-6 h-6 text-yellow-500" />
            </div>
            <div className="flex items-center text-red-500 text-sm">
              <TrendingDown className="w-4 h-4 mr-1" />
              3%
            </div>
          </div>
          <h3 className="text-2xl font-bold text-text-primary">{mockStats.machineUtilization}%</h3>
          <p className="text-sm text-text-secondary">Machine Utilization</p>
          <p className="text-xs text-text-muted mt-1">{mockStats.pendingOrders} pending orders</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Hourly Revenue Chart */}
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Hourly Revenue</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={hourlyRevenueData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2A2D35" />
              <XAxis dataKey="hour" stroke="#9CA3AF" />
              <YAxis stroke="#9CA3AF" />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111318', border: '1px solid #2A2D35' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
              <Bar dataKey="revenue" fill="#4F8EF7" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Service Revenue Breakdown */}
        <div className="bg-surface rounded-card border border-surface-border p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4">Service Revenue Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={serviceRevenueData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ serviceName, percentage }) => `${serviceName}: ${percentage}%`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="revenue"
              >
                {serviceRevenueData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ backgroundColor: '#111318', border: '1px solid #2A2D35' }}
                labelStyle={{ color: '#F3F4F6' }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Machine Status */}
      <div className="bg-surface rounded-card border border-surface-border p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-text-primary">Machine Status</h3>
          <div className="flex items-center text-yellow-500 text-sm">
            <AlertCircle className="w-4 h-4 mr-1" />
            1 machine needs attention
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {machineStatuses.map((machine) => (
            <div key={machine.id} className="bg-surface-light rounded-lg p-4">
              <div className="flex items-center justify-between mb-3">
                <h4 className="font-medium text-text-primary">{machine.name}</h4>
                <div className={`w-2 h-2 rounded-full ${getMachineStatusColor(machine.status)}`}></div>
              </div>
              
              <div className={`inline-block px-2 py-1 text-xs rounded-full mb-3 ${getMachineStatusBg(machine.status)} ${getMachineStatusColor(machine.status)}`}>
                {machine.status.charAt(0).toUpperCase() + machine.status.slice(1)}
              </div>
              
              {machine.status === 'running' && machine.currentCycleTime && (
                <div className="space-y-1">
                  <p className="text-xs text-text-muted">Time remaining</p>
                  <p className="text-sm font-medium text-text-primary">
                    {formatTime(machine.currentCycleTime)}
                  </p>
                  <div className="w-full bg-surface-border rounded-full h-2">
                    <div 
                      className="bg-accent h-2 rounded-full transition-all duration-300"
                      style={{ width: `${machine.utilization}%` }}
                    ></div>
                  </div>
                </div>
              )}
              
              {machine.status === 'idle' && (
                <div className="space-y-1">
                  <p className="text-xs text-text-muted">Utilization</p>
                  <p className="text-sm font-medium text-text-primary">{machine.utilization}%</p>
                </div>
              )}
              
              {machine.status === 'maintenance' && (
                <div className="space-y-1">
                  <p className="text-xs text-red-500">Under maintenance</p>
                  <p className="text-sm text-text-muted">Expected: 2 hours</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
