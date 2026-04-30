export interface DashboardStats {
  totalRevenue: number;
  todayRevenue: number;
  totalOrders: number;
  todayOrders: number;
  averageOrderValue: number;
  machineUtilization: number;
  activeCustomers: number;
  pendingOrders: number;
}

export interface HourlyRevenue {
  hour: number;
  revenue: number;
  orders: number;
}

export interface ServiceRevenue {
  serviceName: string;
  revenue: number;
  orderCount: number;
  percentage: number;
}

export interface MachineStatus {
  id: string;
  name: string;
  type: 'washer' | 'dryer' | 'iron';
  status: 'idle' | 'running' | 'maintenance' | 'error';
  currentCycleTime?: number;
  estimatedCompletion?: Date;
  utilization: number;
}

export interface AIInsight {
  id: string;
  type: 'inventory' | 'upsell' | 'weather' | 'maintenance';
  title: string;
  description: string;
  priority: 'high' | 'medium' | 'low';
  actionable: boolean;
  createdAt: Date;
  data?: any;
}
