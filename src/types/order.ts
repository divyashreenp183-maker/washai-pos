export interface OrderItem {
  id: string;
  serviceId: string;
  serviceName: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  notes?: string;
}

export interface Order {
  id: string;
  customerId: string;
  customerName: string;
  customerPhone: string;
  items: OrderItem[];
  subtotal: number;
  gst: number;
  total: number;
  status: 'pending' | 'in-progress' | 'ready' | 'completed' | 'cancelled';
  paymentMethod: 'cash' | 'card' | 'upi';
  paymentStatus: 'pending' | 'paid' | 'refunded';
  createdAt: Date;
  estimatedReadyAt?: Date;
  completedAt?: Date;
  notes?: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: 'wash' | 'dry-clean' | 'express' | 'iron' | 'stain-removal' | 'bedding';
  estimatedTime: number; // in minutes
  isActive: boolean;
  icon?: string;
}

export interface GarmentAnalysis {
  fabricType: string;
  color: string;
  stains: string[];
  careInstructions: string[];
  recommendedServices: {
    serviceId: string;
    serviceName: string;
    price: number;
    confidence: number;
  }[];
  imageUrl?: string;
}
