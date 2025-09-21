import { ethers } from 'ethers';

export interface QuoteRequest {
  prompt: string;
  userAddress: string; // Now required - connected wallet address
}

export interface QuotePreview {
  from: {
    amount: string;
    token: string;
    chain: string;
  };
  to: {
    amount: string;
    token: string;
    chain: string;
  };
  rate: string;
  costs: {
    totalFeesUSD: string;
    gasFeesUSD: string;
  };
}

export interface ExecutionInfo {
  routeId: string;
  totalSteps: number;
  requiresApproval: boolean;
}

export interface QuoteResult {
  // Li.Fi direct response properties
  action?: {
    fromToken: {
      address: string;
      symbol: string;
      decimals: number;
      chainId?: number;
    };
    toToken: {
      address: string;
      symbol: string;
      decimals: number;
      chainId?: number;
    };
    fromAmount: string;
    fromChainId: number;
    toChainId: number;
  };
  estimate?: {
    toAmount: string;
    gasCosts: Array<{
      type: string;
      amountUSD: string;
    }>;
    executionDuration?: number;
  };
  executionTime?: number;
  
  // Legacy support
  route?: any; // Li.Fi route object
  preview?: QuotePreview;
  executionInfo?: ExecutionInfo;
}

export interface QuoteResponse {
  success: boolean;
  data: {
    result: QuoteResult;
  };
  error?: string;
}

export interface WalletState {
  isConnected: boolean;
  address: string | null;
  provider: ethers.providers.Web3Provider | null;
  signer: ethers.Signer | null;
}

export interface TransactionProgress {
  status: 'idle' | 'pending' | 'success' | 'error';
  currentStep?: number;
  totalSteps?: number;
  message?: string;
  txHash?: string;
}

export interface ApiError {
  message: string;
  code?: string;
  details?: any;
}

// Li.Fi Specific Types
export interface LiFiQuote {
  id: string;
  type: string;
  tool: string;
  estimate: {
    fromAmount: string;
    toAmount: string;
    gasCosts: Array<{
      type: string;
      price: string;
      estimate: string;
    }>;
  };
  action: {
    fromToken: {
      address: string;
      symbol: string;
      decimals: number;
      chainId: number;
    };
    toToken: {
      address: string;
      symbol: string;
      decimals: number;
      chainId: number;
    };
  };
}

export interface LiFiRoute {
  id: string;
  fromChainId: number;
  toChainId: number;
  fromToken: {
    address: string;
    symbol: string;
    decimals: number;
    chainId: number;
  };
  toToken: {
    address: string;
    symbol: string;
    decimals: number;
    chainId: number;
  };
  fromAmount: string;
  toAmount: string;
  steps: LiFiStep[];
}

export interface LiFiStep {
  id: string;
  type: string;
  tool: string;
  action: {
    fromToken: any;
    toToken: any;
    fromAmount: string;
    toAmount: string;
  };
  estimate: {
    gasCosts: any[];
  };
  transactionRequest?: {
    to: string;
    data: string;
    value: string;
    gasLimit?: string;
    gasPrice?: string;
  };
}

export interface ExtendedStatusResponse {
  status: 'STARTED' | 'PENDING' | 'DONE' | 'FAILED';
  txHash?: string;
  error?: {
    message: string;
    code?: string;
  };
  step?: number;
  message?: string;
}

export interface ExecutionOptions {
  infiniteApproval: boolean;
  executeInBackground: boolean;
  updateCallback: (status: ExtendedStatusResponse) => Promise<void>;
}

export interface LiFiConfig {
  integrator: string;
  rpcUrls: Record<number, string[]>;
  providers?: Array<{
    type: 'evm';
    getProvider: () => Promise<ethers.providers.Web3Provider>;
    getAccount: () => Promise<`0x${string}`>;
    getSigner: () => Promise<ethers.Signer>;
    isAddress: (address: string) => boolean;
    getStepExecutor: (step: any) => Promise<StepExecutor>;
  }>;
}

export interface StepExecutor {
  executeStep: (stepConfig: any) => Promise<any>;
  setInteraction: (interaction: any) => void;
  getInteraction: () => any;
  gasLimit: (overrides: any) => Promise<ethers.BigNumber>;
}

// Component Props Types
export interface WalletConnectProps {
  wallet: WalletState;
  onConnect: () => Promise<void>;
  onDisconnect: () => void;
}

export interface PromptInputProps {
  onQuoteReceived: (quote: QuoteResult | null) => void;
  userAddress?: string;
}

export interface QuoteDisplayProps {
  quote: QuoteResult | null;
  wallet: WalletState;
}

export interface TransactionProgressProps {
  progress: TransactionProgress;
}

export interface ErrorDisplayProps {
  error: ApiError | null;
  onDismiss: () => void;
}

// Utility Types
export interface ExamplePrompt {
  text: string;
  description: string;
}

export interface NetworkInfo {
  chainId: number;
  name: string;
  symbol: string;
  rpcUrl: string;
}