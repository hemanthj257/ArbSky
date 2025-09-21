'use client';

import { useState } from 'react';
import WalletConnect from './components/WalletConnect';
import PromptInput from './components/PromptInput';
import QuoteDisplay from './components/QuoteDisplay';
import ErrorDisplay from './components/ErrorDisplay';
import { useWallet } from '@/hooks/useWallet';
import { QuoteResult, ApiError } from '@/types';

export default function HomePage() {
  const { wallet, connectWallet, disconnectWallet } = useWallet();
  const [currentQuote, setCurrentQuote] = useState<QuoteResult | null>(null);
  const [globalError, setGlobalError] = useState<ApiError | null>(null);

  const handleQuoteReceived = (quote: QuoteResult | null) => {
    console.log('📄 PAGE: Received quote in main page:', {
      quoteType: typeof quote,
      isNull: quote === null,
      isString: typeof quote === 'string',
      quoteSample: quote
    });
    
    setCurrentQuote(quote);
    setGlobalError(null);
  };

  const handleError = (error: ApiError) => {
    setGlobalError(error);
    setCurrentQuote(null);
  };

  const clearGlobalError = () => {
    setGlobalError(null);
  };

  return (
    <div className="relative z-10">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="bg-white/10 backdrop-blur-md rounded-2xl p-8 mb-8 text-white text-center shadow-2xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">
            🌉 Li.Fi AI Access Point
          </h1>
          <p className="text-xl md:text-2xl opacity-90 mb-6 max-w-3xl mx-auto">
            Cross-chain bridge & swap operations with natural language
          </p>
          <p className="text-base opacity-75 mb-8 max-w-2xl mx-auto">
            Simply describe what you want to do and let our AI find the best cross-chain routes for you
          </p>
          
          <WalletConnect 
            wallet={wallet} 
            onConnect={connectWallet} 
            onDisconnect={disconnectWallet} 
          />
        </header>

        {/* Global Error Display */}
        {globalError && (
          <div className="mb-8">
            <ErrorDisplay error={globalError} onDismiss={clearGlobalError} />
          </div>
        )}

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="order-2 lg:order-1">
            <PromptInput 
              onQuoteReceived={handleQuoteReceived} 
              wallet={wallet}
            />
          </div>

          {/* Results Section */}
          <div className="order-1 lg:order-2">
            <QuoteDisplay quote={currentQuote} wallet={wallet} />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-16 text-center text-white/60">
          <div className="bg-white/5 backdrop-blur-md rounded-xl p-6">
            <p className="text-sm mb-2">
              Powered by <span className="text-primary font-semibold">Li.Fi</span> & 
              <span className="text-secondary font-semibold"> Ethereum</span>
            </p>
            <div className="flex justify-center items-center gap-4 text-xs">
              <span>🔒 Secure</span>
              <span>⚡ Fast</span>
              <span>🌐 Cross-chain</span>
              <span>🤖 AI-Powered</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}