# WashAI - AI-Powered Laundry POS System

A production-ready, intelligent Point of Sale system designed specifically for the Indian laundry market, featuring AI-powered garment analysis, customer intelligence, and smart inventory management.

## 🚀 Features

### Core POS Functionality
- **Service Catalog**: Complete laundry service management (Regular Wash, Dry Clean, Express, Iron, Stain Removal, Bedding)
- **Customer Management**: Advanced CRM with loyalty tiers (Bronze/Silver/Gold/Platinum)
- **Order Processing**: GST-compliant billing with multiple payment methods (Cash/Card/UPI)
- **Real-time Analytics**: Revenue tracking, order statistics, and machine utilization

### AI-Powered Features
- **🤖 AI Garment Scanner**: Vision-based garment analysis using Claude API
- **💬 AI Chat Assistant**: Streaming responses for business queries and support
- **📊 Customer Intelligence**: AI-driven churn risk scoring and retention messaging
- **🔮 AI Insights Panel**: Predictive analytics for inventory, upselling, and maintenance
- **📈 Smart Inventory**: AI-powered forecasting and automated reorder suggestions

### Indian Market Specifics
- **GST Compliance**: 18% GST calculation on all services
- **UPI Integration**: Support for UPI payments
- **WhatsApp Notifications**: Order ready alerts (mock implementation)
- **Regional Pricing**: INR currency with local market considerations

## 🛠 Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: TailwindCSS with custom design system
- **Routing**: React Router v7
- **Charts**: Recharts for analytics
- **AI Integration**: Anthropic Claude API (claude-sonnet-4-20250514)
- **Storage**: Local Storage for offline functionality
- **Backend**: Express.js API proxy for Claude integration
- **Deployment**: Vercel ready configuration

## 📦 Installation

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Anthropic Claude API key

### Setup

1. **Clone the repository**
```bash
git clone <repository-url>
cd washai
```

2. **Install dependencies**
```bash
npm install
```

3. **Environment Configuration**
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your API keys
nano .env
```

4. **Required Environment Variables**
```env
# Anthropic Claude API Key (required)
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# Optional APIs
VITE_OPENWEATHER_API_KEY=your_openweather_api_key_here
WHATSAPP_API_KEY=your_whatsapp_api_key_here

# Business Configuration
BUSINESS_NAME=WashAI Laundry
BUSINESS_ADDRESS=Your Address, India
BUSINESS_PHONE=+91 XXXXX XXXXX
GST_NUMBER=29AAAPL1234C1ZV
```

## 🚀 Running the Application

### Development Mode
```bash
# Start both client and server
npm run dev

# Or start individually
npm run dev:client  # Frontend on http://localhost:5173
npm run dev:server  # API server on http://localhost:3001
```

### Production Build
```bash
# Build for production
npm run build

# Preview production build
npm run preview

# Start production server
npm start
```

## 📁 Project Structure

```
washai/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Layout.tsx      # Main app layout
│   │   ├── Sidebar.tsx     # Navigation sidebar
│   │   ├── TopBar.tsx      # Header with search
│   │   ├── AIChat.tsx      # AI chat assistant
│   │   ├── ServiceCard.tsx # Service display cards
│   │   ├── Cart.tsx        # Shopping cart
│   │   └── CustomerSearch.tsx # Customer lookup
│   ├── views/              # Page components
│   │   ├── NewOrder.tsx    # POS main screen
│   │   ├── Orders.tsx      # Order management
│   │   ├── Dashboard.tsx   # Analytics dashboard
│   │   ├── AIInsights.tsx  # AI predictions
│   │   ├── Customers.tsx   # Customer management
│   │   ├── GarmentAI.tsx   # Garment scanner
│   │   └── Inventory.tsx   # Inventory management
│   ├── hooks/              # Custom React hooks
│   │   ├── useCart.ts      # Cart management
│   │   ├── useAI.ts        # AI service integration
│   │   └── useCustomers.ts # Customer operations
│   ├── services/           # API and data services
│   │   ├── claude.ts       # Claude API integration
│   │   └── storage.ts      # Local storage management
│   ├── types/              # TypeScript type definitions
│   │   ├── order.ts        # Order-related types
│   │   ├── customer.ts     # Customer types
│   │   ├── service.ts      # Service types
│   │   ├── inventory.ts    # Inventory types
│   │   └── analytics.ts    # Analytics types
│   └── App.tsx             # Main application component
├── server.js               # Express API server
├── vercel.json            # Vercel deployment config
├── tailwind.config.js     # TailwindCSS configuration
├── vite.config.ts         # Vite build configuration
└── package.json           # Dependencies and scripts
```

## 🔧 Configuration

### Claude API Integration
The application uses a proxy server to securely handle Claude API calls:

1. **Frontend** calls `/api/claude/*` endpoints
2. **Server** proxies requests to Claude API with authentication
3. **Streaming** support for real-time chat responses

### AI Features Setup

#### Garment Analysis
- Uses Claude Vision API to analyze uploaded/captured garment images
- Returns fabric type, care instructions, and service recommendations
- Automatically adds suggested services to cart

#### Customer Churn Analysis
- Analyzes customer behavior patterns
- Provides 0-100 churn risk score
- Generates personalized retention messages

#### AI Insights
- Inventory stock-out predictions
- Upsell opportunity identification
- Weather-correlated demand forecasting
- Predictive maintenance alerts

## 🌐 Deployment

### Vercel Deployment

1. **Install Vercel CLI**
```bash
npm i -g vercel
```

2. **Deploy**
```bash
vercel --prod
```

3. **Environment Variables**
Set up environment variables in Vercel dashboard:
- `ANTHROPIC_API_KEY`
- `OPENWEATHER_API_KEY` (optional)
- Other business configuration variables

### Manual Deployment

1. **Build the application**
```bash
npm run build
```

2. **Deploy to your hosting platform**
- Upload `dist/` folder for frontend
- Deploy `server.js` for API backend
- Configure environment variables

## 📱 Features Overview

### POS / New Order Screen
- Service catalog with filtering and search
- Customer search with fuzzy matching
- Real-time cart management with GST calculation
- Multiple payment methods (Cash/Card/UPI)
- Receipt generation

### AI Garment Scanner
- Camera capture using getUserMedia API
- File upload support
- Claude Vision API integration
- Structured analysis results
- Auto-add recommended services

### AI Chat Assistant
- Streaming responses from Claude API
- Context-aware business intelligence
- Quick action chips
- Voice input support (Web Speech API)
- Live business context integration

### Customer Intelligence
- Advanced customer profiles with visit history
- AI-powered churn risk scoring (0-100)
- Lifetime value tracking
- Automated retention messaging
- Tier-based loyalty management

### Dashboard & Analytics
- Real-time revenue and order statistics
- Interactive charts with Recharts
- Machine status tracking
- Hourly revenue breakdown
- Service revenue distribution

### AI Insights Panel
- Predictive inventory alerts
- Upsell opportunity identification
- Weather-based demand forecasting
- Maintenance predictions
- Actionable recommendations

### Smart Inventory
- SKU management with reorder thresholds
- AI consumption forecasting
- Automated reorder suggestions
- Stock-out predictions
- Supplier management

## 🎨 Design System

### Color Palette
- **Background**: #0A0C10 (Dark theme)
- **Surface**: #111318
- **Accent**: #4F8EF7 (Primary blue)
- **Surface Light**: #1A1D23
- **Surface Border**: #2A2D35

### Typography
- **Body**: DM Sans
- **Monospace**: Space Mono (for numbers/codes)

### Components
- **Border Radius**: 12px (cards), 8px (buttons)
- **Animations**: Smooth transitions and micro-interactions
- **Responsive**: Mobile-first design approach

## 🔒 Security Considerations

- API keys stored in environment variables
- CORS configuration for API endpoints
- Input validation and sanitization
- Local storage encryption for sensitive data
- Secure proxy for Claude API calls

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- 📧 Email: contact@washai.com
- 📞 Phone: +91 98765 43210
- 💬 WhatsApp: +91 98765 43210

## 🚀 Roadmap

- [ ] Mobile app (React Native)
- [ ] Advanced reporting features
- [ ] Multi-location support
- [ ] Employee management
- [ ] Advanced integrations (Tally, QuickBooks)
- [ ] Machine learning for demand prediction
- [ ] IoT integration for machine monitoring

---

**Built with ❤️ for the Indian laundry industry**
