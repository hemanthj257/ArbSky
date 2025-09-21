'use client';

import { useCallback } from 'react';
import { WalletState } from '@/types';

export const useLiFiConfig = () => {
  const configureLiFi = useCallback(async (
    wallet: WalletState,
    updateCallback?: (status: any) => Promise<void>
  ) => {
    if (!wallet.signer || !wallet.provider) {
      throw new Error('Wallet not connected');
    }

    try {
      const { createConfig } = await import('@lifi/sdk');
      const { ethers } = await import('ethers');
      
      // Import RPC config
      const { RPC_CONFIG, ChainId } = await import('@/utils/constants');
      
      const address = await wallet.signer.getAddress();
      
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

      // Add providers configuration
      config.providers = [
        {
          type: 'evm',
          getProvider: async () => wallet.provider,
          getAccount: async () => address as `0x${string}`,
          getSigner: async () => wallet.signer,
          resolveAddress: async (nameOrAddress: string) => {
            // Simple address resolution - could be enhanced with ENS
            return ethers.utils.isAddress(nameOrAddress) ? nameOrAddress : null;
          },
          getBalance: async (address: string, token?: any) => {
            if (!token || token.address === ethers.constants.AddressZero) {
              // Get native token balance
              const balance = await wallet.provider!.getBalance(address);
              return {
                amount: balance,
                decimals: 18,
                symbol: 'ETH' // This would be dynamic based on chain
              };
            } else {
              // Get ERC20 token balance
              const tokenContract = new ethers.Contract(
                token.address,
                ['function balanceOf(address) view returns (uint256)'],
                wallet.provider!
              );
              const balance = await tokenContract.balanceOf(address);
              return {
                amount: balance,
                decimals: token.decimals,
                symbol: token.symbol
              };
            }
          },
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
                  if (updateCallback) {
                    await updateCallback({
                      status: 'PENDING',
                      txHash: response.hash,
                      message: 'Transaction submitted, waiting for confirmation...'
                    });
                  }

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

      return config;
    } catch (error) {
      console.error('Failed to configure Li.Fi SDK:', error);
      throw error;
    }
  }, []);

  return {
    configureLiFi
  };
};