'use client';

import { useState } from 'react';
import { useApi } from '@/hooks/useApi';
import { WalletState, QuoteResponse, QuoteResult } from '@/types';

interface PromptInputProps {
  onQuoteReceived: (quote: QuoteResult | null) => void;
  wallet: WalletState;
}

const EXAMPLE_PROMPTS = [
  "Bridge 0.1 ETH from Ethereum to Arbitrum",
  "Swap 100 USDC to USDT on Polygon", 
  "Send 0.05 BNB from BSC to Optimism",
  "Convert all my DAI to ETH on Base chain",
  "Bridge 50% of my USDC to Arbitrum",
  "Swap my entire ETH balance to MATIC on Polygon"
];

export default function PromptInput({ onQuoteReceived, wallet }: PromptInputProps) {
  const [prompt, setPrompt] = useState('');
  const { getQuote, loading, error } = useApi();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!prompt.trim()) {
      alert('Please enter a prompt describing your transaction');
      return;
    }

    if (!wallet.isConnected || !wallet.address) {
      alert('Please connect your wallet first to process natural language requests');
      return;
    }

    try {
      console.log('🚀 STEP 1: Starting natural language request:', {
        prompt: prompt.trim(),
        userAddress: wallet.address,
        timestamp: new Date().toISOString()
      });

      // Always pass wallet address for natural language processing
      console.log('🚀 STEP 2: Calling getQuote API...');
      const response = await getQuote(prompt.trim(), wallet.address);
      
      console.log('🚀 STEP 3: API Response received:', {
        success: response.success,
        hasData: !!response.data,
        hasResult: !!response.data?.result,
        resultType: typeof response.data?.result,
        resultPreview: response.data?.result
      });

      console.log('🚀 STEP 4: Passing result to QuoteDisplay component');
      onQuoteReceived(response.data.result); // Extract the result from response
      setPrompt(''); // Clear input after success
      
      console.log('✅ STEP 5: Natural language processing completed successfully');
      
    } catch (err: any) {
      console.error('❌ STEP ERROR: Natural language processing failed:', {
        error: err.message,
        prompt: prompt.trim(),
        userAddress: wallet.address,
        timestamp: new Date().toISOString()
      });
      // Error is already handled and displayed by useApi hook
    }
  };

  const handleExampleClick = (examplePrompt: string) => {
    setPrompt(examplePrompt);
  };

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        🤖 AI Cross-Chain Assistant
      </h2>
      
      <div className="mb-6 p-4 rounded-lg bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-white/20">
        <p className="text-white/90 text-sm mb-2">
          💡 <strong>Natural Language Processing:</strong> Describe your transaction in plain English!
        </p>
        <p className="text-white/70 text-xs">
          Your wallet address is automatically included for accurate balance checking and route optimization.
        </p>
      </div>
      
      {/* Wallet Status - Enhanced */}
      <div className="mb-6 p-4 rounded-lg bg-white/5 border border-white/10">
        {wallet.isConnected ? (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-green-400">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
              <span className="text-sm font-medium">Wallet Connected</span>
            </div>
            <div className="text-xs text-white/60">
              Address: {wallet.address?.slice(0, 8)}...{wallet.address?.slice(-6)}
            </div>
            <div className="text-xs text-green-300">
              ✅ Ready for natural language processing
            </div>
          </div>
        ) : (
          <div className="flex items-center gap-2 text-yellow-400">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <span className="text-sm">Connect wallet to enable AI processing</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label htmlFor="prompt" className="block text-sm font-medium text-white/80 mb-3">
            Describe your cross-chain transaction:
          </label>
          <textarea
            id="prompt"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g., Bridge 0.1 ETH from Ethereum to Arbitrum, or Swap all my USDC to DAI on Polygon"
            className="w-full p-4 border-2 border-white/20 rounded-lg focus:border-blue-400 focus:outline-none bg-white/5 text-white placeholder-white/50 min-h-[120px] resize-none"
            disabled={loading || !wallet.isConnected}
          />
        </div>

        {/* Example Prompts - Enhanced */}
        <div>
          <p className="text-sm text-white/70 mb-3">💡 Try these natural language examples:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {EXAMPLE_PROMPTS.map((example, index) => (
              <button
                key={index}
                type="button"
                onClick={() => handleExampleClick(example)}
                className="text-left p-3 text-sm bg-white/5 hover:bg-white/10 rounded-lg border border-white/10 hover:border-white/20 text-white/80 hover:text-white transition-all duration-200 group"
                disabled={loading}
              >
                <span className="group-hover:text-blue-300">{example}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={loading || !prompt.trim() || !wallet.isConnected}
          className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Processing Natural Language...
            </>
          ) : (
            <>
              🚀 Process with AI
            </>
          )}
        </button>

        {error && (
          <div className="p-4 bg-red-500/20 border border-red-500/50 rounded-lg">
            <p className="text-red-200 text-sm">❌ {error}</p>
          </div>
        )}
      </form>
    </div>
  );
}