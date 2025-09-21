'use client';

import React, { useState } from 'react';
import { QuoteDisplayProps } from '@/types';
import { useTransaction } from '../../hooks/useTransaction';
import TransactionProgress from './TransactionProgress';

const QuoteDisplay: React.FC<QuoteDisplayProps> = ({ quote, wallet }) => {
  const { progress, executeTransaction, resetProgress } = useTransaction();
  const [isExecuting, setIsExecuting] = useState(false);

  const handleExecute = async () => {
    if (!quote || !wallet.isConnected) return;

    setIsExecuting(true);
    try {
      console.log('🚀 EXECUTING TRANSACTION:', {
        hasQuote: !!quote,
        hasNestedQuote: !!(quote as any).quote,
        quoteStructure: Object.keys(quote),
        walletConnected: wallet.isConnected
      });

      // Extract the Li.Fi quote from the nested structure
      const anyQuote = quote as any;
      const lifiQuote = anyQuote.quote; // The actual Li.Fi quote is nested under 'quote' property
      
      if (!lifiQuote) {
        throw new Error('No Li.Fi quote found in response');
      }

      console.log('🔄 Passing Li.Fi quote to executeTransaction:', lifiQuote);
      
      // Pass the actual Li.Fi quote object to executeTransaction
      await executeTransaction(lifiQuote, wallet);
    } catch (error) {
      console.error('❌ Transaction execution failed:', error);
    } finally {
      setIsExecuting(false);
    }
  };

  const formatAmount = (amount: string) => {
    const num = parseFloat(amount);
    return num.toLocaleString(undefined, { maximumFractionDigits: 6 });
  };

  if (!quote) {
    return (
      <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
        <div className="text-center text-white/70">
          <div className="w-16 h-16 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">💎</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Ready for Cross-Chain Magic</h3>
          <p className="text-sm">
            Connect your wallet and enter a prompt to get started with AI-powered cross-chain transactions
          </p>
        </div>
      </div>
    );
  }

  // Debug logging to see actual structure
  console.log('🎯 QUOTE DISPLAY - Received quote:', JSON.stringify(quote, null, 2));
  console.log('🎯 QUOTE DISPLAY - Quote keys:', Object.keys(quote));
  console.log('🎯 QUOTE DISPLAY - Quote type:', typeof quote);

  // Check if this is an error message instead of a quote
  if (typeof quote === 'string') {
    return (
      <div className="bg-red-500/20 border border-red-500/50 rounded-2xl p-8">
        <div className="text-center text-red-200">
          <div className="w-16 h-16 bg-red-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">❌</span>
          </div>
          <h3 className="text-xl font-semibold mb-2">Error</h3>
          <p className="text-sm mb-4">{quote}</p>
          <p className="text-xs text-red-300">
            This usually means the operation is not supported or there was an issue processing your request.
          </p>
        </div>
      </div>
    );
  }

  // Handle different possible data structures from the backend
  let fromAmount, fromToken, fromChain, toAmount, toToken, toChain, gasCost, executionTime;

  console.log('🔍 ANALYZING QUOTE STRUCTURE:', {
    hasPreview: !!quote.preview,
    hasRoute: !!quote.route,
    hasQuoteProperty: !!(quote as any).quote,
    hasDirectAction: !!(quote as any).action,
    hasDirectEstimate: !!(quote as any).estimate,
    quoteKeys: Object.keys(quote)
  });

  // Check if this is the nested quote structure from your backend
  const anyQuote = quote as any;
  const nestedQuote = anyQuote.quote; // The actual Li.Fi quote is nested under 'quote' property
  
  if (nestedQuote && nestedQuote.action && nestedQuote.estimate) {
    console.log('📊 Using NESTED LIFI structure:', { action: nestedQuote.action, estimate: nestedQuote.estimate });
    
    // Parse amounts and convert from wei to readable format
    const fromAmountWei = nestedQuote.action.fromAmount;
    const toAmountWei = nestedQuote.estimate.toAmount;
    const fromDecimals = nestedQuote.action.fromToken?.decimals || 18;
    const toDecimals = nestedQuote.action.toToken?.decimals || 18;
    
    console.log('🔢 RAW VALUES:', {
      fromAmountWei,
      toAmountWei,
      fromDecimals,
      toDecimals
    });
    
    // Convert wei to human readable format
    fromAmount = (parseFloat(fromAmountWei) / Math.pow(10, fromDecimals)).toFixed(6);
    toAmount = (parseFloat(toAmountWei) / Math.pow(10, toDecimals)).toFixed(6);
    
    // Add validation warning for amount discrepancy
    const actualFromAmountNum = parseFloat(fromAmount);
    console.log('⚠️ AMOUNT VALIDATION:', {
      actualFromAmount: actualFromAmountNum,
      isLargeAmount: actualFromAmountNum > 0.1,
      possibleDiscrepancy: actualFromAmountNum > 0.1 && 'User may have requested smaller amount'
    });
    
    fromToken = nestedQuote.action.fromToken?.symbol || 'TOKEN';
    fromChain = getChainName(nestedQuote.action.fromChainId);
    toToken = nestedQuote.action.toToken?.symbol || 'TOKEN';
    toChain = getChainName(nestedQuote.action.toChainId);
    
    // Calculate total gas costs and fees
    const gasCosts = nestedQuote.estimate.gasCosts || [];
    const feeCosts = nestedQuote.estimate.feeCosts || [];
    
    const totalGasCostUSD = gasCosts.reduce((sum: number, cost: any) => sum + parseFloat(cost.amountUSD || '0'), 0);
    const totalFeeCostUSD = feeCosts.reduce((sum: number, fee: any) => sum + parseFloat(fee.amountUSD || '0'), 0);
    
    gasCost = (totalGasCostUSD + totalFeeCostUSD).toFixed(4);
    executionTime = nestedQuote.estimate.executionDuration || nestedQuote.executionTime || 1;
    
  } else if (anyQuote.action && anyQuote.estimate) {
    console.log('📊 Using DIRECT LIFI structure:', { action: anyQuote.action, estimate: anyQuote.estimate });
    
    // Parse amounts and convert from wei to readable format
    const fromAmountWei = anyQuote.action.fromAmount;
    const toAmountWei = anyQuote.estimate.toAmount;
    const fromDecimals = anyQuote.action.fromToken?.decimals || 18;
    const toDecimals = anyQuote.action.toToken?.decimals || 18;
    
    // Convert wei to human readable format
    fromAmount = (parseFloat(fromAmountWei) / Math.pow(10, fromDecimals)).toFixed(6);
    toAmount = (parseFloat(toAmountWei) / Math.pow(10, toDecimals)).toFixed(6);
    
    fromToken = anyQuote.action.fromToken?.symbol || 'TOKEN';
    fromChain = getChainName(anyQuote.action.fromChainId);
    toToken = anyQuote.action.toToken?.symbol || 'TOKEN';
    toChain = getChainName(anyQuote.action.toChainId);
    
    // Calculate total gas costs and fees
    const gasCosts = anyQuote.estimate.gasCosts || [];
    const feeCosts = anyQuote.estimate.feeCosts || [];
    
    const totalGasCostUSD = gasCosts.reduce((sum: number, cost: any) => sum + parseFloat(cost.amountUSD || '0'), 0);
    const totalFeeCostUSD = feeCosts.reduce((sum: number, fee: any) => sum + parseFloat(fee.amountUSD || '0'), 0);
    
    gasCost = (totalGasCostUSD + totalFeeCostUSD).toFixed(4);
    executionTime = anyQuote.estimate.executionDuration || anyQuote.executionTime || 1;
    
  } else if (quote.preview) {
    console.log('📊 Using PREVIEW structure:', quote.preview);
    // Expected structure with preview
    fromAmount = quote.preview.from?.amount || 'Unknown';
    fromToken = quote.preview.from?.token || 'Unknown';
    fromChain = quote.preview.from?.chain || 'Unknown';
    toAmount = quote.preview.to?.amount || 'Unknown';
    toToken = quote.preview.to?.token || 'Unknown';
    toChain = quote.preview.to?.chain || 'Unknown';
    gasCost = quote.preview.costs?.totalFeesUSD || 'Unknown';
  } else if (quote.route) {
    console.log('📊 Using ROUTE structure:', quote.route);
    // Direct Li.Fi route structure
    const route = quote.route;
    fromAmount = route.fromAmount || 'Unknown';
    fromToken = route.fromToken?.symbol || 'Unknown';
    fromChain = route.fromChain?.name || 'Unknown';
    toAmount = route.toAmount || 'Unknown';
    toToken = route.toToken?.symbol || 'Unknown';
    toChain = route.toChain?.name || 'Unknown';
    gasCost = route.gasCostUSD || 'Unknown';
    executionTime = route.estimatedExecutionTime;
  } else {
    console.log('📊 Using FALLBACK structure for unknown format');
    // Fallback for unknown structure - treat as any to access potential properties
    fromAmount = anyQuote.fromAmount || 'Unknown';
    fromToken = anyQuote.fromToken?.symbol || 'TOKEN';
    fromChain = anyQuote.fromChain?.name || 'Chain';
    toAmount = anyQuote.toAmount || 'Unknown';
    toToken = anyQuote.toToken?.symbol || 'TOKEN';
    toChain = anyQuote.toChain?.name || 'Chain';
    gasCost = anyQuote.gasCostUSD || 'Unknown';
    executionTime = anyQuote.estimatedExecutionTime;
  }

  // Helper function to get chain name from chain ID
  function getChainName(chainId: number): string {
    const chainNames: { [key: number]: string } = {
      1: 'Ethereum',
      8453: 'Base',
      42161: 'Arbitrum',
      137: 'Polygon',
      10: 'Optimism',
      56: 'BSC',
      43114: 'Avalanche'
    };
    return chainNames[chainId] || `Chain ${chainId}`;
  }

  console.log('🔢 EXTRACTED VALUES:', {
    fromAmount,
    fromToken,
    fromChain,
    toAmount,
    toToken,
    toChain,
    gasCost,
    executionTime
  });

  return (
    <div className="bg-white/10 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
      <h2 className="text-2xl font-bold text-white mb-6 text-center">
        🎯 Cross-Chain Quote
      </h2>

      {/* Amount Validation Warning */}
      {parseFloat(fromAmount) >= 0.1 && (
        <div className="mb-6 p-4 rounded-lg bg-yellow-500/20 border border-yellow-500/30">
          <div className="flex items-start gap-3">
            <span className="text-yellow-400 text-xl">⚠️</span>
            <div>
              <div className="text-yellow-200 font-medium text-sm mb-1">
                Amount Processing Notice
              </div>
              <div className="text-yellow-100/80 text-xs">
                Processing <strong>{formatAmount(fromAmount)} {fromToken}</strong>. If you requested a smaller amount (e.g., 0.000001 ETH), 
                please check with the backend - there may be a parsing discrepancy in the natural language processing.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Quote Preview */}
      <div className="bg-white/10 rounded-xl p-6 mb-6 border border-white/20">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
          {/* From Section */}
          <div className="flex-1">
            <div className="text-white/70 text-sm mb-1">From</div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-bold text-xl">
                    {formatAmount(fromAmount)} {fromToken}
                  </div>
                  <div className="text-white/70 text-sm">
                    {fromChain}
                  </div>
                </div>
                <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">💰</span>
                </div>
              </div>
            </div>
          </div>

          {/* Arrow */}
          <div className="flex lg:flex-col items-center justify-center">
            <div className="bg-gradient-to-r from-blue-500 to-purple-600 p-3 rounded-full">
              <span className="text-white text-xl">→</span>
            </div>
          </div>

          {/* To Section */}
          <div className="flex-1">
            <div className="text-white/70 text-sm mb-1">To</div>
            <div className="bg-white/10 rounded-lg p-4">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-white font-bold text-xl">
                    {formatAmount(toAmount)} {toToken}
                  </div>
                  <div className="text-white/70 text-sm">
                    {toChain}
                  </div>
                </div>
                <div className="w-12 h-12 bg-secondary/20 rounded-full flex items-center justify-center">
                  <span className="text-2xl">💎</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quote Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="text-white/70 text-sm mb-1">Total Fees</div>
          <div className="text-white font-semibold">
            {typeof gasCost === 'string' && gasCost.includes('$') ? gasCost : `$${gasCost}`}
          </div>
        </div>
        
        <div className="bg-white/5 rounded-lg p-4 border border-white/10">
          <div className="text-white/70 text-sm mb-1">Execution Time</div>
          <div className="text-white font-semibold">
            {executionTime ? `~${Math.ceil(executionTime / 60)} minutes` : '~2-5 minutes'}
          </div>
        </div>
      </div>

      {/* Progress Display */}
      {(progress.status !== 'idle' || isExecuting) && (
        <div className="mb-6">
          <TransactionProgress progress={progress} />
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleExecute}
          disabled={!wallet.isConnected || isExecuting || progress.status === 'pending'}
          className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 disabled:from-gray-500 disabled:to-gray-600 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          {isExecuting || progress.status === 'pending' ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              Executing...
            </>
          ) : (
            <>
              🚀 Execute Transaction
            </>
          )}
        </button>

        {progress.status !== 'idle' && (
          <button
            onClick={resetProgress}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-200 border border-white/20"
          >
            Reset
          </button>
        )}
      </div>

      {/* Connection Warning */}
      {!wallet.isConnected && (
        <div className="mt-4 p-4 bg-yellow-500/20 border border-yellow-500/50 rounded-lg">
          <p className="text-yellow-200 text-sm text-center">
            ⚠️ Connect your wallet to execute transactions
          </p>
        </div>
      )}

      {/* Raw Data Validation */}
      <details className="mt-6 bg-blue-500/10 rounded-lg border border-blue-500/20">
        <summary className="p-4 text-blue-200 cursor-pointer hover:text-blue-100">
          🔍 Raw Amount Validation (Click to expand)
        </summary>
        <div className="p-4 border-t border-blue-500/20 space-y-3">
          <div className="text-xs text-blue-100">
            <div className="mb-2 font-medium">📊 Parsed Values:</div>
            <div className="grid grid-cols-2 gap-4 bg-blue-900/20 p-3 rounded">
              <div>
                <div className="text-blue-200">From Amount (Wei):</div>
                <div className="font-mono text-blue-100">{(quote as any)?.quote?.action?.fromAmount || 'N/A'}</div>
              </div>
              <div>
                <div className="text-blue-200">From Amount (Human):</div>
                <div className="font-mono text-blue-100">{fromAmount} {fromToken}</div>
              </div>
              <div>
                <div className="text-blue-200">To Amount (Wei):</div>
                <div className="font-mono text-blue-100">{(quote as any)?.quote?.estimate?.toAmount || 'N/A'}</div>
              </div>
              <div>
                <div className="text-blue-200">To Amount (Human):</div>
                <div className="font-mono text-blue-100">{toAmount} {toToken}</div>
              </div>
            </div>
            <div className="mt-3 text-xs text-blue-200">
              💡 If you requested a different amount, this indicates a backend parsing issue.
            </div>
          </div>
        </div>
      </details>

      {/* Debug Information */}
      <details className="mt-6 bg-white/5 rounded-lg border border-white/10">
        <summary className="p-4 text-white/70 cursor-pointer hover:text-white">
          🔍 Debug Information (Click to expand)
        </summary>
        <div className="p-4 border-t border-white/10">
          <pre className="text-xs text-white/60 whitespace-pre-wrap overflow-auto max-h-40">
            {JSON.stringify(quote, null, 2)}
          </pre>
        </div>
      </details>
    </div>
  );
};

export default QuoteDisplay;