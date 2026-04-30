import { useState, useCallback } from 'react';
import { claudeService } from '../services/claude';
import type { ClaudeMessage } from '../services/claude';

export const useAI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(async (messages: ClaudeMessage[], systemPrompt?: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const response = await claudeService.sendMessage(messages, systemPrompt);
      return response;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to send message';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const analyzeGarment = useCallback(async (imageUrl: string) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const analysis = await claudeService.analyzeGarment(imageUrl);
      return analysis;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze garment';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const analyzeChurnRisk = useCallback(async (customerData: any) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const riskScore = await claudeService.analyzeChurnRisk(customerData);
      return riskScore;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to analyze churn risk';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const generateInsights = useCallback(async (businessData: any) => {
    setIsLoading(true);
    setError(null);
    
    try {
      const insights = await claudeService.generateInsights(businessData);
      return insights;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate insights';
      setError(errorMessage);
      throw err;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const streamResponse = useCallback(async (
    messages: ClaudeMessage[],
    onChunk: (chunk: string) => void,
    systemPrompt?: string
  ) => {
    setIsLoading(true);
    setError(null);
    
    try {
      await claudeService.streamResponse(messages, onChunk, systemPrompt);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to stream response';
      setError(errorMessage);
      onChunk(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  return {
    isLoading,
    error,
    sendMessage,
    analyzeGarment,
    analyzeChurnRisk,
    generateInsights,
    streamResponse,
    clearError
  };
};
