# Li.Fi AI Cross-Chain Frontend

A modern Next.js frontend application for cross-chain bridge & swap operations with natural language processing, built to integrate with the Li.Fi AI backend.

## 🚀 Features

- **Natural Language Processing**: Describe transactions in plain English
- **MetaMask Integration**: Secure wallet connection and transaction signing
- **Cross-Chain Operations**: Bridge and swap tokens across multiple networks
- **Real-Time Progress**: Live transaction status updates
- **Responsive Design**: Mobile-first, accessible interface
- **Type Safety**: Full TypeScript implementation
- **Modern Stack**: Next.js 14+ with App Router

## 🛠 Tech Stack

- **Frontend**: Next.js 14+, React 18, TypeScript
- **Styling**: Tailwind CSS with custom animations
- **Wallet**: Ethers.js v5, MetaMask integration
- **Blockchain**: Li.Fi SDK for cross-chain operations
- **Development**: ESLint, PostCSS, Autoprefixer

## 📦 Installation

1. **Clone and navigate to the project:**
   ```bash
   cd /home/hehe/dev/skynetUI/lifi-frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your configuration
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3001`

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file with:

```bash
BACKEND_URL=http://localhost:3000
NEXT_PUBLIC_NETWORK_ID=1
```

### Backend Requirements

Ensure the Li.Fi backend is running on `http://localhost:3000` with these endpoints:
- `POST /natural-request` - Main AI processing
- `GET /health` - Health check
- `POST /api/execute-route` - Route execution

## 🏗 Project Structure

```
lifi-frontend/
├── app/                    # Next.js App Router
│   ├── components/         # React components
│   │   ├── WalletConnect.tsx
│   │   ├── PromptInput.tsx
│   │   ├── QuoteDisplay.tsx
│   │   ├── TransactionProgress.tsx
│   │   └── ErrorDisplay.tsx
│   ├── layout.tsx          # Root layout
│   ├── page.tsx            # Main page
│   └── globals.css         # Global styles
├── hooks/                  # Custom React hooks
│   ├── useWallet.ts        # Wallet connection
│   ├── useApi.ts           # Backend integration
│   └── useTransaction.ts   # Transaction execution
├── types/                  # TypeScript definitions
│   └── index.ts
├── utils/                  # Utilities and constants
│   └── constants.ts
├── package.json
├── next.config.js
├── tailwind.config.js
└── tsconfig.json
```

## 🎯 Usage

1. **Connect Wallet**: Click "Connect Wallet" to link your MetaMask
2. **Enter Prompt**: Describe your transaction in natural language
3. **Review Quote**: See the route details and costs
4. **Execute**: Confirm and execute the transaction
5. **Track Progress**: Monitor real-time transaction status

### Example Prompts

- "Swap 1 ETH to USDC on Arbitrum"
- "Bridge 1000 USDC from Polygon to Optimism"
- "Show me all supported chains"
- "List available tokens on Ethereum"

## 🔗 API Integration

The frontend integrates with the backend through these key endpoints:

### Natural Language Request
```typescript
POST /natural-request
{
  "prompt": "Swap 1 ETH to USDC on Arbitrum",
  "userAuthPayload": {
    "userAddress": "0x..."
  }
}
```

### Response Format
```typescript
{
  "success": true,
  "data": {
    "result": {
      "route": { /* Li.Fi route object */ },
      "preview": {
        "from": { "amount": "1.0", "token": "ETH", "chain": "Ethereum" },
        "to": { "amount": "3250.45", "token": "USDC", "chain": "Arbitrum" },
        "rate": "1 ETH = 3250.45 USDC",
        "costs": { "totalFeesUSD": "$12.50", "gasFeesUSD": "$8.30" }
      },
      "executionInfo": {
        "routeId": "route_123",
        "totalSteps": 2,
        "requiresApproval": true
      }
    }
  }
}
```

## 🎨 Customization

### Styling
- Modify `tailwind.config.js` for theme changes
- Update `app/globals.css` for custom styles
- Colors and animations defined in CSS variables

### Components
- All components are in `app/components/`
- Fully typed with TypeScript interfaces
- Responsive and accessible by default

### Hooks
- `useWallet`: MetaMask connection management
- `useApi`: Backend communication
- `useTransaction`: Li.Fi SDK integration

## 🧪 Development

### Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run start      # Start production server
npm run lint       # Run ESLint
npm run type-check # TypeScript validation
```

### Development Guidelines

1. **TypeScript**: All components must be fully typed
2. **Responsive**: Mobile-first design approach
3. **Accessibility**: WCAG 2.1 compliance
4. **Performance**: Optimize for Core Web Vitals

## 🚀 Deployment

### Production Build

```bash
npm run build
npm run start
```

### Environment Setup

1. Configure production environment variables
2. Ensure backend API is accessible
3. Set up HTTPS for secure wallet connections
4. Configure CSP headers for security

## 🔒 Security

- **Wallet Security**: Private keys never leave the browser
- **HTTPS**: Required for MetaMask integration
- **CSP**: Content Security Policy headers
- **Input Validation**: All user inputs sanitized

## 🐛 Troubleshooting

### Common Issues

1. **MetaMask Not Detected**
   - Ensure MetaMask extension is installed
   - Check browser compatibility

2. **Connection Refused**
   - Verify backend is running on port 3000
   - Check CORS configuration

3. **Transaction Failures**
   - Ensure sufficient gas fees
   - Check network connectivity
   - Verify wallet has required tokens

### Debug Mode

Set `NODE_ENV=development` for detailed logging:
```bash
NODE_ENV=development npm run dev
```

## 📚 Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Li.Fi SDK](https://docs.li.fi/)
- [Ethers.js](https://docs.ethers.io/v5/)
- [Tailwind CSS](https://tailwindcss.com/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Li.Fi team for the cross-chain infrastructure
- MetaMask for wallet integration
- Next.js team for the amazing framework
- Tailwind CSS for the utility-first styling

---

**Built with ❤️ for the DeFi community**