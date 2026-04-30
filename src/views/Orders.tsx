import React, { useState } from 'react';
import { Search, Filter, Download, Eye, Clock, CheckCircle, XCircle, AlertCircle } from 'lucide-react';
import type { Order } from '../types';

const mockOrders: Order[] = [
  {
    id: 'ORD-001',
    customerId: '1',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98765 43210',
    items: [
      {
        id: '1',
        serviceId: '1',
        serviceName: 'Regular Wash',
        quantity: 3,
        unitPrice: 50,
        totalPrice: 150
      },
      {
        id: '2',
        serviceId: '4',
        serviceName: 'Iron & Press',
        quantity: 2,
        unitPrice: 30,
        totalPrice: 60
      }
    ],
    subtotal: 210,
    gst: 38,
    total: 248,
    status: 'in-progress',
    paymentMethod: 'upi',
    paymentStatus: 'paid',
    createdAt: new Date('2024-04-29T10:30:00'),
    estimatedReadyAt: new Date('2024-04-29T11:30:00')
  },
  {
    id: 'ORD-002',
    customerId: '2',
    customerName: 'Priya Patel',
    customerPhone: '+91 87654 32109',
    items: [
      {
        id: '3',
        serviceId: '2',
        serviceName: 'Dry Clean',
        quantity: 1,
        unitPrice: 120,
        totalPrice: 120
      }
    ],
    subtotal: 120,
    gst: 22,
    total: 142,
    status: 'ready',
    paymentMethod: 'card',
    paymentStatus: 'paid',
    createdAt: new Date('2024-04-29T09:15:00'),
    estimatedReadyAt: new Date('2024-04-29T11:15:00')
  },
  {
    id: 'ORD-003',
    customerId: '3',
    customerName: 'Amit Kumar',
    customerPhone: '+91 76543 21098',
    items: [
      {
        id: '4',
        serviceId: '3',
        serviceName: 'Express Wash',
        quantity: 2,
        unitPrice: 80,
        totalPrice: 160
      }
    ],
    subtotal: 160,
    gst: 29,
    total: 189,
    status: 'pending',
    paymentMethod: 'cash',
    paymentStatus: 'pending',
    createdAt: new Date('2024-04-30T08:45:00'),
    estimatedReadyAt: new Date('2024-04-30T09:15:00')
  }
];

export const Orders: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending': return <Clock className="w-4 h-4 text-yellow-500" />;
      case 'in-progress': return <AlertCircle className="w-4 h-4 text-blue-500" />;
      case 'ready': return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'cancelled': return <XCircle className="w-4 h-4 text-red-500" />;
      default: return <Clock className="w-4 h-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'ready': return 'bg-green-100 text-green-800';
      case 'completed': return 'bg-green-100 text-green-900';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPaymentMethodIcon = (method: string) => {
    switch (method) {
      case 'cash': return '💵';
      case 'card': return '💳';
      case 'upi': return '📱';
      default: return '💰';
    }
  };

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.customerPhone.includes(searchQuery);
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Orders</h1>
        <p className="text-text-secondary">Manage and track all laundry orders</p>
      </div>

      {/* Filters */}
      <div className="bg-surface rounded-card border border-surface-border p-4 mb-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="flex flex-col sm:flex-row gap-4 flex-1">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted"
              />
            </div>
            
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="in-progress">In Progress</option>
              <option value="ready">Ready</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <button className="flex items-center space-x-2 px-4 py-2 bg-accent text-white rounded-lg hover:bg-accent/90 transition-colors">
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-surface rounded-card border border-surface-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-surface-light border-b border-surface-border">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Order ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Customer
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Total
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Payment
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Created
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-text-secondary uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-surface-border">
              {filteredOrders.map((order) => (
                <tr key={order.id} className="hover:bg-surface-light transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary">{order.id}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-text-primary">{order.customerName}</div>
                      <div className="text-sm text-text-muted">{order.customerPhone}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-text-primary">
                      {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                    </div>
                    <div className="text-xs text-text-muted">
                      {order.items.map(item => item.serviceName).join(', ')}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-text-primary">₹{order.total}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(order.status)}
                      <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(order.status)}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1).replace('-', ' ')}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center space-x-2">
                      <span>{getPaymentMethodIcon(order.paymentMethod)}</span>
                      <div>
                        <div className="text-sm text-text-primary capitalize">{order.paymentMethod}</div>
                        <div className={`text-xs ${
                          order.paymentStatus === 'paid' ? 'text-green-500' : 'text-yellow-500'
                        }`}>
                          {order.paymentStatus}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-text-primary">
                      {order.createdAt.toLocaleDateString()}
                    </div>
                    <div className="text-xs text-text-muted">
                      {order.createdAt.toLocaleTimeString()}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button className="text-accent hover:text-accent/90 transition-colors">
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
