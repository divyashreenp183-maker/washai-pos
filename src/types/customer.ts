export interface Customer {
  id: string;
  name: string;
  phone: string;
  email?: string;
  address?: string;
  tier: 'bronze' | 'silver' | 'gold' | 'platinum';
  totalOrders: number;
  totalSpent: number;
  averageOrderValue: number;
  lastVisitDate: Date;
  registrationDate: Date;
  loyaltyPoints: number;
  churnRisk: number; // 0-100
  retentionMessage?: string;
  preferences?: {
    preferredServices: string[];
    specialInstructions: string;
    deliveryPreference: 'pickup' | 'delivery';
  };
}

export interface CustomerVisit {
  id: string;
  customerId: string;
  orderId: string;
  visitDate: Date;
  totalAmount: number;
  services: string[];
  notes?: string;
}

export interface ChurnAnalysis {
  customerId: string;
  riskScore: number;
  riskFactors: {
    factor: string;
    impact: number;
    description: string;
  }[];
  recommendations: string[];
  lastUpdated: Date;
}
