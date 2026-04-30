import React, { useState } from 'react';
import { Search } from 'lucide-react';
import type { Service, OrderItem, Customer } from '../types';
import { ServiceCard } from '../components/ServiceCard';
import { Cart } from '../components/Cart';
import { CustomerSearch } from '../components/CustomerSearch';

const mockServices: Service[] = [
  {
    id: '1',
    name: 'Regular Wash',
    description: 'Standard washing service',
    basePrice: 50,
    category: 'wash',
    estimatedTime: 45,
    isActive: true,
    icon: '👔'
  },
  {
    id: '2',
    name: 'Dry Clean',
    description: 'Professional dry cleaning',
    basePrice: 120,
    category: 'dry-clean',
    estimatedTime: 120,
    isActive: true,
    icon: '🧥'
  },
  {
    id: '3',
    name: 'Express Wash',
    description: 'Same day service',
    basePrice: 80,
    category: 'express',
    estimatedTime: 30,
    isActive: true,
    icon: '⚡'
  },
  {
    id: '4',
    name: 'Iron & Press',
    description: 'Professional ironing',
    basePrice: 30,
    category: 'iron',
    estimatedTime: 20,
    isActive: true,
    icon: '🔥'
  },
  {
    id: '5',
    name: 'Stain Removal',
    description: 'Specialized stain treatment',
    basePrice: 60,
    category: 'stain-removal',
    estimatedTime: 60,
    isActive: true,
    icon: '✨'
  },
  {
    id: '6',
    name: 'Bedding Clean',
    description: 'Duvets, pillows, sheets',
    basePrice: 150,
    category: 'bedding',
    estimatedTime: 180,
    isActive: true,
    icon: '🛏️'
  }
];

const serviceCategories = [
  { id: 'all', name: 'All Services', icon: '📋' },
  { id: 'wash', name: 'Wash', icon: '👔' },
  { id: 'dry-clean', name: 'Dry Clean', icon: '🧥' },
  { id: 'express', name: 'Express', icon: '⚡' },
  { id: 'iron', name: 'Iron', icon: '🔥' },
  { id: 'stain-removal', name: 'Stain Removal', icon: '✨' },
  { id: 'bedding', name: 'Bedding', icon: '🛏️' }
];

export const NewOrder: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cart, setCart] = useState<OrderItem[]>([]);
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = mockServices.filter(service => {
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleAddToCart = (service: Service) => {
    setCart(prevCart => {
      const existingItem = prevCart.find(item => item.serviceId === service.id);
      if (existingItem) {
        return prevCart.map(item =>
          item.serviceId === service.id
            ? { ...item, quantity: item.quantity + 1, totalPrice: (item.quantity + 1) * service.basePrice }
            : item
        );
      }
      return [...prevCart, {
        id: Date.now().toString(),
        serviceId: service.id,
        serviceName: service.name,
        quantity: 1,
        unitPrice: service.basePrice,
        totalPrice: service.basePrice
      }];
    });
  };

  const handleUpdateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      handleRemoveFromCart(itemId);
      return;
    }
    setCart(prevCart =>
      prevCart.map(item =>
        item.id === itemId
          ? { ...item, quantity, totalPrice: quantity * item.unitPrice }
          : item
      )
    );
  };

  const handleRemoveFromCart = (itemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== itemId));
  };

  const subtotal = cart.reduce((sum, item) => sum + item.totalPrice, 0);
  const gst = Math.round(subtotal * 0.18);
  const total = subtotal + gst;

  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-text-primary mb-2">New Order</h1>
        <p className="text-text-secondary">Create a new laundry order for your customer</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Customer Search */}
          <CustomerSearch
            selectedCustomer={selectedCustomer}
            onSelectCustomer={setSelectedCustomer}
          />

          {/* Service Categories */}
          <div className="bg-surface rounded-card border border-surface-border p-4">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-text-primary">Services</h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-text-muted" />
                <input
                  type="text"
                  placeholder="Search services..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 pr-4 py-2 bg-surface-light border border-surface-border rounded-lg focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent text-text-primary placeholder-text-muted text-sm w-64"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 mb-4">
              {serviceCategories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-accent text-white'
                      : 'bg-surface-light text-text-secondary hover:bg-surface-border hover:text-text-primary'
                  }`}
                >
                  <span className="mr-2">{category.icon}</span>
                  {category.name}
                </button>
              ))}
            </div>

            {/* Service Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredServices.map(service => (
                <ServiceCard
                  key={service.id}
                  service={service}
                  onAddToCart={() => handleAddToCart(service)}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Cart Sidebar */}
        <div className="lg:col-span-1">
          <Cart
            cart={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveFromCart={handleRemoveFromCart}
            subtotal={subtotal}
            gst={gst}
            total={total}
            selectedCustomer={selectedCustomer}
          />
        </div>
      </div>
    </div>
  );
};
