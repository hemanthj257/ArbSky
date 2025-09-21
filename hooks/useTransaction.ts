'use client';

import { useState, useCallback } from 'react';
import { TransactionProgress, WalletState, ExtendedStatusResponse, LiFiQuote } from '@/types';

export const useTransaction = () => {
  const [progress, setProgress] = useState<TransactionProgress>({
    status: 'idle'
  });

  const executeTransaction = useCallback(async (
    quote: LiFiQuote, 
    wallet: WalletState
  ): Promise<void> => {
    if (!wallet.signer || !wallet.provider) {
      throw new Error('Wallet not connected');
    }

    setProgress({
      status: 'pending',
      currentStep: 1,
      totalSteps: 3,
      message: 'Initializing Li.Fi SDK...'
    });

    try {
      // Step 1: Configure Li.Fi SDK
      const updateCallback = async (status: ExtendedStatusResponse) => {
        console.log('Transaction status:', status);
        
        setProgress(prev => ({
          ...prev,
          status: status.status === 'DONE' ? 'success' : 
                  status.status === 'FAILED' ? 'error' : 'pending',
          message: status.message || getStatusMessage(status.status),
          txHash: status.txHash || prev.txHash,
          currentStep: status.step || prev.currentStep
        }));

        if (status.status === 'DONE') {
          setProgress(prev => ({
            ...prev,
            status: 'success',
            currentStep: 3,
            message: 'Li.Fi bridge completed successfully!',
          }));
        } else if (status.status === 'FAILED') {
          setProgress(prev => ({
            ...prev,
            status: 'error',
            message: status.error?.message || 'Li.Fi bridge failed',
          }));
          throw new Error(status.error?.message || 'Bridge failed');
        }
      };

      await configureLiFiSDK(wallet, updateCallback);

      // Step 2: Convert quote to route
      setProgress(prev => ({
        ...prev,
        currentStep: 2,
        message: 'Converting quote to executable route...'
      }));

      console.log('🔄 About to convert quote to route:', {
        quoteStructure: Object.keys(quote),
        hasAction: !!(quote as any).action,
        hasEstimate: !!(quote as any).estimate,
        hasTransactionRequest: !!(quote as any).transactionRequest
      });

      const { convertQuoteToRoute } = await import('@lifi/sdk');
      // Use actual Li.Fi SDK types
      const route = await convertQuoteToRoute(quote as any);
      console.log('✅ Successfully converted route:', route);

      // Step 3: Execute the route
      setProgress(prev => ({
        ...prev,
        currentStep: 3,
        message: 'Executing cross-chain transaction...'
      }));

      const { executeRoute } = await import('@lifi/sdk');
      
      // Extended execution options
      const executionOptions = {
        infiniteApproval: false,
        executeInBackground: false,
        updateCallback
      };

      // Execute the route
      const result = await executeRoute(route, executionOptions);
      console.log('Execution result:', result);

      // Final success state
      setProgress({
        status: 'success',
        currentStep: 3,
        totalSteps: 3,
        message: 'Transaction completed successfully!',
        txHash: (result as any)?.hash || (result as any)?.transactionHash || 'Unknown'
      });

    } catch (error: any) {
      console.error('❌ Transaction execution failed:', {
        errorMessage: error.message,
        errorStack: error.stack,
        errorCode: error.code,
        fullError: error
      });
      
      setProgress({
        status: 'error',
        message: error.message || 'Transaction failed'
      });

      throw error;
    }
  }, []);

  const configureLiFiSDK = async (
    wallet: WalletState,
    updateCallback: (status: ExtendedStatusResponse) => Promise<void>
  ) => {
    const { createConfig } = await import('@lifi/sdk');
    const { ethers } = await import('ethers');
    
    // Import RPC config
    const { RPC_CONFIG, ChainId } = await import('@/utils/constants');
    
    const address = await wallet.signer!.getAddress();
    
    const config: any = {
      integrator: 'skynet',
      rpcUrls: {
        [ChainId.SOLANA]: [RPC_CONFIG.HELIUS_RPC_URL],
        [ChainId.ARB]: [RPC_CONFIG.ARBITRUM_RPC_URL],
        [ChainId.BSC]: [RPC_CONFIG.BSC_RPC_URL],
        [ChainId.ETH]: [RPC_CONFIG.ETH_RPC_URL],
        [ChainId.OPT]: [RPC_CONFIG.OPTIMISM_RPC_URL],
        [ChainId.BAS]: [RPC_CONFIG.BASE_RPC_URL],
      },
    };

    // Add providers if ethersProvider is available
    config.providers = [
      {
        type: 'evm',
        getProvider: async () => wallet.provider,
        getAccount: async () => address as `0x${string}`,
        getSigner: async () => wallet.signer,
        isAddress: (address: string) => ethers.utils.isAddress(address),
        getStepExecutor: async (step: any) => {
          let currentInteraction: any = null;
          return {
            executeStep: async (stepConfig: any) => {
              try {
                console.log("Executing step with config:", JSON.stringify(stepConfig, null, 2));

                if (!stepConfig || !stepConfig.transactionRequest) {
                  throw new Error('Invalid step configuration - missing transaction request');
                }

                // Use the transaction request from the step config
                const tx = stepConfig.transactionRequest;
                console.log("Using transaction request:", JSON.stringify(tx, null, 2));

                const response = await wallet.signer!.sendTransaction(tx);
                console.log("Transaction sent:", response.hash);
                
                // Update callback with transaction hash
                await updateCallback({
                  status: 'PENDING',
                  txHash: response.hash,
                  message: 'Transaction submitted, waiting for confirmation...'
                });

                const receipt = await response.wait();
                console.log("Transaction confirmed:", receipt);
                return receipt;
              } catch (error) {
                console.error("Error executing step:", error);
                throw error;
              }
            },
            setInteraction: (interaction: any) => {
              currentInteraction = interaction;
              console.log("Set interaction:", interaction);
            },
            getInteraction: () => currentInteraction,
            gasLimit: async (overrides: any) => {
              try {
                const signerAddress = await wallet.signer!.getAddress();
                const tx = {
                  from: signerAddress,
                  ...step.transaction,
                  ...overrides
                };
                return await wallet.signer!.estimateGas(tx);
              } catch (error) {
                console.error("Error estimating gas:", error);
                throw error;
              }
            }
          };
        }
      }
    ];

    // Initialize SDK with config
    createConfig(config);
    console.log('Li.Fi SDK configured successfully');
  };

  const getStatusMessage = (status: string): string => {
    switch (status) {
      case 'STARTED':
        return 'Transaction started...';
      case 'PENDING':
        return 'Transaction pending confirmation...';
      case 'DONE':
        return 'Transaction completed!';
      case 'FAILED':
        return 'Transaction failed';
      default:
        return 'Processing transaction...';
    }
  };

  const resetProgress = useCallback(() => {
    setProgress({ status: 'idle' });
  }, []);

  const approveToken = useCallback(async (
    tokenAddress: string,
    spenderAddress: string,
    amount: string,
    wallet: WalletState
  ): Promise<void> => {
    if (!wallet.signer) {
      throw new Error('Wallet not connected');
    }

    setProgress({
      status: 'pending',
      currentStep: 0,
      totalSteps: 2,
      message: 'Approving token spending...'
    });

    try {
      // Dynamically import ethers
      const { ethers } = await import('ethers');
      
      // ERC20 approval ABI
      const erc20ABI = [
        'function approve(address spender, uint256 amount) external returns (bool)'
      ];

      const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, wallet.signer);
      
      const tx = await tokenContract.approve(spenderAddress, amount);
      
      setProgress(prev => ({
        ...prev,
        message: 'Waiting for approval confirmation...',
        txHash: tx.hash
      }));

      await tx.wait();

      setProgress({
        status: 'success',
        currentStep: 1,
        totalSteps: 2,
        message: 'Token approval successful!',
        txHash: tx.hash
      });
    } catch (error: any) {
      console.error('Token approval failed:', error);
      
      setProgress({
        status: 'error',
        message: error.message || 'Token approval failed'
      });

      throw error;
    }
  }, []);

  const checkApproval = useCallback(async (
    tokenAddress: string,
    ownerAddress: string,
    spenderAddress: string,
    requiredAmount: string,
    wallet: WalletState
  ): Promise<boolean> => {
    if (!wallet.provider) {
      return false;
    }

    try {
      // Dynamically import ethers
      const { ethers } = await import('ethers');
      
      // ERC20 allowance ABI
      const erc20ABI = [
        'function allowance(address owner, address spender) external view returns (uint256)'
      ];

      const tokenContract = new ethers.Contract(tokenAddress, erc20ABI, wallet.provider);
      const allowance = await tokenContract.allowance(ownerAddress, spenderAddress);
      
      return allowance.gte(ethers.BigNumber.from(requiredAmount));
    } catch (error) {
      console.error('Failed to check approval:', error);
      return false;
    }
  }, []);

  return {
    progress,
    executeTransaction,
    approveToken,
    checkApproval,
    resetProgress
  };
};