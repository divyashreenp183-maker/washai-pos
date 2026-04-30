import { useState, useEffect } from 'react';
import type { Customer } from '../types';
import { StorageService } from '../services/storage';
import { useAI } from './useAI';

export const useCustomers = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const { analyzeChurnRisk } = useAI();

  // Load customers from localStorage on mount
  useEffect(() => {
    const savedCustomers = StorageService.getCustomers();
    setCustomers(savedCustomers);
    setIsLoading(false);
  }, []);

  // Save customers to localStorage whenever they change
  useEffect(() => {
    if (!isLoading) {
      StorageService.saveCustomers(customers);
    }
  }, [customers, isLoading]);

  const addCustomer = (customer: Customer) => {
    setCustomers(prev => [...prev, customer]);
  };

  const updateCustomer = (customerId: string, updates: Partial<Customer>) => {
    setCustomers(prev =>
      prev.map(customer =>
        customer.id === customerId
          ? { ...customer, ...updates }
          : customer
      )
    );
  };

  const deleteCustomer = (customerId: string) => {
    setCustomers(prev => prev.filter(customer => customer.id !== customerId));
  };

  const searchCustomers = (query: string): Customer[] => {
    return StorageService.searchCustomers(query);
  };

  const analyzeCustomerChurn = async (customer: Customer): Promise<number> => {
    try {
      const customerData = {
        totalOrders: customer.totalOrders,
        totalSpent: customer.totalSpent,
        averageOrderValue: customer.averageOrderValue,
        lastVisitDate: customer.lastVisitDate.toISOString(),
        registrationDate: customer.registrationDate.toISOString(),
        loyaltyPoints: customer.loyaltyPoints,
        visitFrequency: calculateVisitFrequency(customer),
        preferredServices: customer.preferences?.preferredServices || []
      };

      const churnRisk = await analyzeChurnRisk(customerData);
      
      // Update customer with new churn risk
      updateCustomer(customer.id, { churnRisk });
      
      return churnRisk;
    } catch (error) {
      console.error('Error analyzing churn risk:', error);
      return customer.churnRisk; // Return existing risk if analysis fails
    }
  };

  const generateRetentionMessage = async (customer: Customer): Promise<string> => {
    const messages = [
      {
        role: 'user' as const,
        content: `Generate a personalized retention message for this customer:

Customer Details:
- Name: ${customer.name}
- Tier: ${customer.tier}
- Total Orders: ${customer.totalOrders}
- Total Spent: ₹${customer.totalSpent}
- Average Order Value: ₹${customer.averageOrderValue}
- Last Visit: ${customer.lastVisitDate.toLocaleDateString()}
- Loyalty Points: ${customer.loyaltyPoints}
- Churn Risk: ${customer.churnRisk}%
- Preferred Services: ${customer.preferences?.preferredServices.join(', ') || 'None'}

Business Context:
- Indian laundry service with GST pricing
- Services: Regular Wash, Dry Clean, Express, Iron, Stain Removal, Bedding
- Customer tiers: Bronze, Silver, Gold, Platinum
- Payment methods: Cash, Card, UPI

Generate a concise, personalized message (max 100 words) that:
1. Acknowledges their loyalty status
2. Offers relevant incentives based on their tier and preferences
3. Creates urgency if churn risk is high
4. Uses appropriate tone for Indian customers
5. Mentions specific services they might like

Respond with only the message text, no additional formatting.`
      }
    ];

    try {
      const { sendMessage } = useAI();
      const message = await sendMessage(messages);
      return message;
    } catch (error) {
      console.error('Error generating retention message:', error);
      return generateDefaultRetentionMessage(customer);
    }
  };

  const calculateVisitFrequency = (customer: Customer): number => {
    const daysSinceRegistration = Math.floor(
      (Date.now() - customer.registrationDate.getTime()) / (1000 * 60 * 60 * 24)
    );
    return daysSinceRegistration > 0 ? (customer.totalOrders / daysSinceRegistration) * 30 : 0; // visits per month
  };

  const generateDefaultRetentionMessage = (customer: Customer): string => {
    const tierBenefits = {
      bronze: 'Enjoy 10% off your next order',
      silver: 'Get 15% off plus priority service',
      gold: 'Receive 20% off and exclusive perks',
      platinum: 'Enjoy 25% off with VIP treatment'
    };

    if (customer.churnRisk > 60) {
      return `Hi ${customer.name}, we miss you! As our valued ${customer.tier} member, ${tierBenefits[customer.tier]}. Come back soon and let us serve you better!`;
    }

    return `Hi ${customer.name}, thank you for being a loyal ${customer.tier} member! ${tierBenefits[customer.tier]} on your next visit. We appreciate your business!`;
  };

  const getCustomerStats = () => {
    const totalCustomers = customers.length;
    const activeCustomers = customers.filter(c => {
      const daysSinceLastVisit = Math.floor(
        (Date.now() - c.lastVisitDate.getTime()) / (1000 * 60 * 60 * 24)
      );
      return daysSinceLastVisit <= 30; // Active if visited in last 30 days
    }).length;

    const highRiskCustomers = customers.filter(c => c.churnRisk > 60).length;
    const avgChurnRisk = customers.length > 0 
      ? customers.reduce((sum, c) => sum + c.churnRisk, 0) / customers.length 
      : 0;

    const tierDistribution = customers.reduce((acc, customer) => {
      acc[customer.tier] = (acc[customer.tier] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return {
      totalCustomers,
      activeCustomers,
      highRiskCustomers,
      avgChurnRisk: Math.round(avgChurnRisk),
      tierDistribution
    };
  };

  return {
    customers,
    isLoading,
    addCustomer,
    updateCustomer,
    deleteCustomer,
    searchCustomers,
    analyzeCustomerChurn,
    generateRetentionMessage,
    getCustomerStats
  };
};
