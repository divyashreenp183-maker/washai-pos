export interface ClaudeMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface ClaudeRequest {
  messages: ClaudeMessage[];
  max_tokens?: number;
  temperature?: number;
  system?: string;
}

export interface ClaudeResponse {
  id: string;
  type: string;
  role: string;
  content: Array<{
    type: string;
    text: string;
  }>;
  usage: {
    input_tokens: number;
    output_tokens: number;
  };
}

export interface GarmentAnalysisRequest {
  imageUrl: string;
  prompt?: string;
}

export interface ChurnAnalysisRequest {
  customerData: {
    totalOrders: number;
    totalSpent: number;
    averageOrderValue: number;
    lastVisitDate: string;
    registrationDate: string;
    loyaltyPoints: number;
    visitFrequency: number;
    preferredServices: string[];
  };
}

class ClaudeService {
  private baseUrl = '/api/claude';

  async sendMessage(messages: ClaudeMessage[], systemPrompt?: string): Promise<string> {
    try {
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages,
          system: systemPrompt,
          max_tokens: 1000,
          temperature: 0.7,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ClaudeResponse = await response.json();
      return data.content[0]?.text || 'Sorry, I could not process your request.';
    } catch (error) {
      console.error('Error calling Claude API:', error);
      return 'I apologize, but I\'m having trouble connecting right now. Please try again later.';
    }
  }

  async analyzeGarment(imageUrl: string): Promise<any> {
    const prompt = `Analyze this garment image and provide a detailed analysis in JSON format with the following structure:
{
  "fabricType": "string",
  "color": "string", 
  "stains": ["string"],
  "careInstructions": ["string"],
  "recommendedServices": [
    {
      "serviceId": "string",
      "serviceName": "string", 
      "price": number,
      "confidence": number
    }
  ]
}

Be specific about fabric types, identify any visible stains or damage, and provide appropriate care instructions. Recommend relevant laundry services with pricing in INR.`;

    try {
      const response = await fetch(`${this.baseUrl}/vision`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          imageUrl,
          prompt,
          max_tokens: 1000,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.content[0]?.text;
    } catch (error) {
      console.error('Error analyzing garment:', error);
      throw new Error('Failed to analyze garment. Please try again.');
    }
  }

  async analyzeChurnRisk(customerData: ChurnAnalysisRequest['customerData']): Promise<number> {
    const prompt = `Analyze the following customer data and calculate a churn risk score (0-100) where 0 is very low risk and 100 is very high risk:

Customer Data:
- Total Orders: ${customerData.totalOrders}
- Total Spent: ₹${customerData.totalSpent}
- Average Order Value: ₹${customerData.averageOrderValue}
- Last Visit: ${customerData.lastVisitDate}
- Registration Date: ${customerData.registrationDate}
- Loyalty Points: ${customerData.loyaltyPoints}
- Visit Frequency: ${customerData.visitFrequency} visits/month
- Preferred Services: ${customerData.preferredServices.join(', ')}

Consider factors like:
- Recency of last visit
- Order frequency trends
- Spending patterns
- Loyalty program engagement
- Service diversity

Respond with only a single number between 0-100 representing the churn risk score.`;

    try {
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 10,
          temperature: 0.3,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data: ClaudeResponse = await response.json();
      const scoreText = data.content[0]?.text || '50';
      const score = parseInt(scoreText.trim());
      return isNaN(score) ? 50 : Math.min(100, Math.max(0, score));
    } catch (error) {
      console.error('Error analyzing churn risk:', error);
      return 50; // Default medium risk
    }
  }

  async generateInsights(businessData: any): Promise<any> {
    const systemPrompt = `You are an AI business intelligence assistant for a laundry service business. Analyze the provided business data and generate actionable insights.

Business Context:
- Indian laundry service with GST pricing (18% tax)
- Services: Regular Wash, Dry Clean, Express, Iron, Stain Removal, Bedding
- Payment methods: Cash, Card, UPI
- Customer tiers: Bronze, Silver, Gold, Platinum

Generate insights in these categories:
1. Inventory alerts (stock levels, reorder suggestions)
2. Upsell opportunities (customer behavior patterns)
3. Operational efficiency (machine utilization, staffing)
4. Customer retention (churn risks, loyalty opportunities)

Respond in JSON format with insights array.`;

    try {
      const response = await fetch(`${this.baseUrl}/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: JSON.stringify(businessData) }],
          system: systemPrompt,
          max_tokens: 2000,
          temperature: 0.5,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      return data.content[0]?.text;
    } catch (error) {
      console.error('Error generating insights:', error);
      throw new Error('Failed to generate insights');
    }
  }

  async streamResponse(messages: ClaudeMessage[], onChunk: (chunk: string) => void, systemPrompt?: string): Promise<void> {
    try {
      const response = await fetch(`${this.baseUrl}/chat/stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages,
          system: systemPrompt,
          max_tokens: 1000,
          temperature: 0.7,
          stream: true,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('Response body is not readable');
      }

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            if (data === '[DONE]') continue;
            
            try {
              const parsed = JSON.parse(data);
              if (parsed.content && parsed.content[0]?.text) {
                onChunk(parsed.content[0].text);
              }
            } catch (e) {
              // Ignore parsing errors for SSE chunks
            }
          }
        }
      }
    } catch (error) {
      console.error('Error in stream response:', error);
      onChunk('Error: Could not connect to AI assistant.');
    }
  }
}

export const claudeService = new ClaudeService();
