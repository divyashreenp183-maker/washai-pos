export interface Service {
  id: string;
  name: string;
  description: string;
  basePrice: number;
  category: 'wash' | 'dry-clean' | 'express' | 'iron' | 'stain-removal' | 'bedding';
  estimatedTime: number; // in minutes
  isActive: boolean;
  icon?: string;
  gstRate?: number; // Default 18%
}

export interface ServiceCategory {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
}
