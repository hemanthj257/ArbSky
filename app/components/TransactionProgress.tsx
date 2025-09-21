'use client';

import React from 'react';
import { TransactionProgressProps } from '@/types';

const TransactionProgress: React.FC<TransactionProgressProps> = ({ progress }) => {
  const getStatusIcon = () => {
    switch (progress.status) {
      case 'pending':
        return (
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500"></div>
        );
      case 'success':
        return (
          <svg className="w-6 h-6 text-green-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'error':
        return (
          <svg className="w-6 h-6 text-red-500" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getStatusColor = () => {
    switch (progress.status) {
      case 'pending':
        return 'border-blue-500 bg-blue-500/10';
      case 'success':
        return 'border-green-500 bg-green-500/10';
      case 'error':
        return 'border-red-500 bg-red-500/10';
      default:
        return 'border-gray-500 bg-gray-500/10';
    }
  };

  const getProgressPercentage = () => {
    if (progress.status === 'success') return 100;
    if (progress.status === 'error') return 0;
    if (progress.currentStep && progress.totalSteps) {
      return (progress.currentStep / progress.totalSteps) * 100;
    }
    return progress.status === 'pending' ? 30 : 0;
  };

  if (progress.status === 'idle') return null;

  return (
    <div className={`border rounded-lg p-4 ${getStatusColor()}`}>
      <div className="flex items-center gap-3 mb-3">
        {getStatusIcon()}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <span className="text-white font-medium">
              {progress.status === 'pending' && 'Transaction in Progress'}
              {progress.status === 'success' && 'Transaction Successful'}
              {progress.status === 'error' && 'Transaction Failed'}
            </span>
            {progress.currentStep && progress.totalSteps && (
              <span className="text-white/70 text-sm">
                Step {progress.currentStep} of {progress.totalSteps}
              </span>
            )}
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-white/20 rounded-full h-2 mb-2">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ${
                progress.status === 'success' ? 'bg-green-500' :
                progress.status === 'error' ? 'bg-red-500' : 'bg-blue-500'
              }`}
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
        </div>
      </div>

      {/* Status Message */}
      {progress.message && (
        <div className="text-white/80 text-sm mb-3">
          {progress.message}
        </div>
      )}

      {/* Transaction Hash */}
      {progress.txHash && (
        <div className="flex items-center gap-2 text-xs">
          <span className="text-white/70">Transaction Hash:</span>
          <code className="bg-white/10 px-2 py-1 rounded text-white font-mono break-all">
            {progress.txHash}
          </code>
          <button
            onClick={() => navigator.clipboard?.writeText(progress.txHash || '')}
            className="text-blue-400 hover:text-blue-300 ml-1"
            title="Copy to clipboard"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M8 3a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1z" />
              <path d="M6 3a2 2 0 00-2 2v11a2 2 0 002 2h8a2 2 0 002-2V5a2 2 0 00-2-2 3 3 0 01-3 3H9a3 3 0 01-3-3z" />
            </svg>
          </button>
        </div>
      )}

      {/* Additional Status Information */}
      {progress.status === 'success' && (
        <div className="mt-3 p-3 bg-green-500/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-green-400 text-lg">🎉</span>
            <span className="text-green-100 text-sm font-medium">
              Your cross-chain transaction has been completed successfully!
            </span>
          </div>
        </div>
      )}

      {progress.status === 'error' && (
        <div className="mt-3 p-3 bg-red-500/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-red-400 text-lg">❌</span>
            <span className="text-red-100 text-sm font-medium">
              Transaction failed. Please try again or check your wallet.
            </span>
          </div>
        </div>
      )}

      {progress.status === 'pending' && (
        <div className="mt-3 p-3 bg-blue-500/20 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-blue-400 text-lg">⏳</span>
            <span className="text-blue-100 text-sm font-medium">
              Please wait while your transaction is being processed...
            </span>
          </div>
        </div>
      )}
    </div>
  );
};

export default TransactionProgress;