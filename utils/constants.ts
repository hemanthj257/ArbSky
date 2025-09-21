// API Configuration
export const API_CONFIG = {
  BASE_URL: process.env.BACKEND_URL || 'https://arbisky-c0n663.stackos.io',
  ENDPOINTS: {
    NATURAL_REQUEST: '/natural-request',
    HEALTH: '/health',
    EXECUTE_ROUTE: '/api/execute-route',
  },
  TIMEOUT: 30000, // 30 seconds
};

// RPC Configuration for Li.Fi
export const RPC_CONFIG = {
  HELIUS_RPC_URL: 'https://mainnet.helius-rpc.com',
  ARBITRUM_RPC_URL: 'https://arb1.arbitrum.io/rpc',
  BSC_RPC_URL: 'https://bsc-dataseed.binance.org',
  ETH_RPC_URL: 'https://eth.llamarpc.com',
  OPTIMISM_RPC_URL: 'https://mainnet.optimism.io',
  BASE_RPC_URL: 'https://mainnet.base.org',
};

// Chain IDs for Li.Fi
export const ChainId = {
  ETH: 1,
  ARB: 42161,
  BSC: 56,
  OPT: 10,
  BAS: 8453,
  SOLANA: 1151111081099710, // Solana chain ID
};

// Network Configuration
export const SUPPORTED_NETWORKS = {
  ETHEREUM: {
    chainId: 1,
    name: 'Ethereum',
    symbol: 'ETH',
    rpcUrl: 'https://eth.llamarpc.com',
    blockExplorerUrl: 'https://etherscan.io',
  },
  POLYGON: {
    chainId: 137,
    name: 'Polygon',
    symbol: 'MATIC',
    rpcUrl: 'https://polygon.llamarpc.com',
    blockExplorerUrl: 'https://polygonscan.com',
  },
  ARBITRUM: {
    chainId: 42161,
    name: 'Arbitrum',
    symbol: 'ETH',
    rpcUrl: 'https://arb1.arbitrum.io/rpc',
    blockExplorerUrl: 'https://arbiscan.io',
  },
  OPTIMISM: {
    chainId: 10,
    name: 'Optimism',
    symbol: 'ETH',
    rpcUrl: 'https://mainnet.optimism.io',
    blockExplorerUrl: 'https://optimistic.etherscan.io',
  },
  BASE: {
    chainId: 8453,
    name: 'Base',
    symbol: 'ETH',
    rpcUrl: 'https://mainnet.base.org',
    blockExplorerUrl: 'https://basescan.org',
  },
};

// Popular Token Addresses
export const POPULAR_TOKENS = {
  ETHEREUM: {
    ETH: '0x0000000000000000000000000000000000000000',
    USDC: '0xA0b86a33E6417aFb2ff3ac5c6bDE71C6F2C9F97E',
    USDT: '0xdAC17F958D2ee523a2206206994597C13D831ec7',
    DAI: '0x6B175474E89094C44Da98b954EedeAC495271d0F',
    WBTC: '0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599',
  },
  POLYGON: {
    MATIC: '0x0000000000000000000000000000000000000000',
    USDC: '0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174',
    USDT: '0xc2132D05D31c914a87C6611C10748AEb04B58e8F',
    DAI: '0x8f3Cf7ad23Cd3CaDbD9735AFf958023239c6A063',
    WBTC: '0x1BFD67037B42Cf73acF2047067bd4F2C47D9BfD6',
  },
  ARBITRUM: {
    ETH: '0x0000000000000000000000000000000000000000',
    USDC: '0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8',
    USDT: '0xFd086bC7CD5C481DCC9C85ebE478A1C0b69FCbb9',
    DAI: '0xDA10009cBd5D07dd0CeCc66161FC93D7c9000da1',
    WBTC: '0x2f2a2543B76A4166549F7aaB2e75Bef0aefC5B0f',
  },
};

// Example Prompts for the UI
export const EXAMPLE_PROMPTS = [
  {
    text: "Get a quote for swapping 1 ETH from Ethereum to USDC on Arbitrum",
    description: "Cross-chain ETH to USDC swap",
    category: "swap"
  },
  {
    text: "Find routes for bridging 1000 USDC from Polygon to Optimism",
    description: "Bridge USDC between L2s",
    category: "bridge"
  },
  {
    text: "Show me all supported chains",
    description: "View available networks",
    category: "info"
  },
  {
    text: "List available tokens on Ethereum",
    description: "Browse Ethereum tokens",
    category: "info"
  },
  {
    text: "Bridge 0.5 ETH from Ethereum to Polygon",
    description: "ETH bridge to Polygon",
    category: "bridge"
  },
  {
    text: "Swap 500 USDT to DAI on Polygon",
    description: "Same-chain token swap",
    category: "swap"
  },
];

// UI Constants
export const UI_CONSTANTS = {
  ANIMATION_DURATION: 200,
  DEBOUNCE_DELAY: 300,
  POLLING_INTERVAL: 5000,
  MAX_RETRIES: 3,
  TOAST_DURATION: 5000,
};

// Error Messages
export const ERROR_MESSAGES = {
  WALLET_NOT_CONNECTED: 'Please connect your wallet to continue',
  WALLET_NOT_FOUND: 'MetaMask not found. Please install MetaMask extension.',
  NETWORK_ERROR: 'Network error. Please check your connection and try again.',
  TRANSACTION_FAILED: 'Transaction failed. Please try again.',
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction.',
  USER_REJECTED: 'Transaction was rejected by user.',
  INVALID_AMOUNT: 'Please enter a valid amount.',
  UNKNOWN_ERROR: 'An unknown error occurred. Please try again.',
};

// Success Messages
export const SUCCESS_MESSAGES = {
  WALLET_CONNECTED: 'Wallet connected successfully!',
  TRANSACTION_SUBMITTED: 'Transaction submitted successfully!',
  TRANSACTION_CONFIRMED: 'Transaction confirmed on blockchain!',
  QUOTE_GENERATED: 'Quote generated successfully!',
};

// Local Storage Keys
export const STORAGE_KEYS = {
  WALLET_ADDRESS: 'lifi_wallet_address',
  RECENT_TRANSACTIONS: 'lifi_recent_transactions',
  USER_PREFERENCES: 'lifi_user_preferences',
  LAST_CONNECTED_WALLET: 'lifi_last_wallet',
};

// Validation Rules
export const VALIDATION = {
  MIN_AMOUNT: 0.000001,
  MAX_AMOUNT: 1000000,
  ADDRESS_REGEX: /^0x[a-fA-F0-9]{40}$/,
  AMOUNT_DECIMAL_PLACES: 18,
};

// Feature Flags
export const FEATURES = {
  ENABLE_ANALYTICS: true,
  ENABLE_ERROR_REPORTING: true,
  ENABLE_BETA_FEATURES: false,
  ENABLE_DARK_MODE: false,
  ENABLE_NOTIFICATIONS: true,
};

// Theme Configuration
export const THEME = {
  COLORS: {
    primary: '#2196F3',
    secondary: '#21CBF3',
    success: '#28a745',
    warning: '#ffc107',
    error: '#dc3545',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
  },
  BREAKPOINTS: {
    sm: '640px',
    md: '768px',
    lg: '1024px',
    xl: '1280px',
    '2xl': '1536px',
  },
  SHADOWS: {
    small: '0 1px 3px 0 rgba(0, 0, 0, 0.1)',
    medium: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
    large: '0 10px 15px -3px rgba(0, 0, 0, 0.1)',
    xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
  },
};

// Utility Functions
export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatAmount = (amount: string | number, decimals: number = 6): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '0';
  return num.toLocaleString(undefined, { 
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0 
  });
};

export const formatCurrency = (amount: string | number, currency: string = 'USD'): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  if (isNaN(num)) return '$0';
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(num);
};

export const isValidAddress = (address: string): boolean => {
  return VALIDATION.ADDRESS_REGEX.test(address);
};

export const isValidAmount = (amount: string): boolean => {
  const num = parseFloat(amount);
  return !isNaN(num) && num >= VALIDATION.MIN_AMOUNT && num <= VALIDATION.MAX_AMOUNT;
};

export const getExplorerUrl = (txHash: string, chainId: number): string => {
  const network = Object.values(SUPPORTED_NETWORKS).find(n => n.chainId === chainId);
  if (!network) return '';
  return `${network.blockExplorerUrl}/tx/${txHash}`;
};

export const sleep = (ms: number): Promise<void> => {
  return new Promise(resolve => setTimeout(resolve, ms));
};

export const retry = async <T>(
  fn: () => Promise<T>, 
  retries: number = UI_CONSTANTS.MAX_RETRIES,
  delay: number = 1000
): Promise<T> => {
  try {
    return await fn();
  } catch (error) {
    if (retries <= 0) throw error;
    await sleep(delay);
    return retry(fn, retries - 1, delay * 2);
  }
};

// Development/Debug Utilities
export const isDevelopment = (): boolean => {
  return process.env.NODE_ENV === 'development';
};

export const log = (...args: any[]): void => {
  if (isDevelopment()) {
    console.log('[Li.Fi Frontend]', ...args);
  }
};

export const logError = (error: any, context?: string): void => {
  if (isDevelopment()) {
    console.error('[Li.Fi Frontend Error]', context || '', error);
  }
  
  // In production, you might want to send to error reporting service
  // if (FEATURES.ENABLE_ERROR_REPORTING) {
  //   // Send to error reporting service
  // }
};