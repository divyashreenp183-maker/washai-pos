export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  category: string;
  currentStock: number;
  reorderThreshold: number;
  reorderQuantity: number;
  unitCost: number;
  unitPrice: number;
  supplier: string;
  lastRestocked: Date;
  consumptionRate: number; // units per day
  forecastedStockout?: Date;
  isActive: boolean;
}

export interface InventoryForecast {
  itemId: string;
  currentStock: number;
  forecastedDemand: number;
  stockoutDate: Date;
  recommendedAction: 'reorder-now' | 'monitor' | 'overstocked';
  confidence: number;
}

export interface ReorderSuggestion {
  itemId: string;
  itemName: string;
  suggestedQuantity: number;
  urgency: 'high' | 'medium' | 'low';
  reason: string;
  estimatedCost: number;
}
