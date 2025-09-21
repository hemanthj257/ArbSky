'use client';

import { useState } from 'react';
import { QuoteRequest, QuoteResponse } from '@/types';

const API_BASE = 'https://arbisky-c0n663.stackos.io';

export const useApi = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const getQuote = async (prompt: string, userAddress: string): Promise<QuoteResponse> => {
    // Always require userAddress - no optional parameter
    if (!userAddress) {
      throw new Error('User address is required. Please connect your wallet first.');
    }

    setLoading(true);
    setError(null);

    try {
      const requestBody: QuoteRequest = {
        prompt: prompt.trim(),
        userAddress: userAddress.toLowerCase() // Normalize address format
      };

      const apiKey = process.env.NEXT_PUBLIC_X_API_KEY || 'sk_bB9fBB_1753609140372_fxvkn06uho6';
      
      console.log('🚀 Sending authenticated request to backend:', {
        endpoint: `${API_BASE}/natural-request`,
        prompt: requestBody.prompt,
        userAddress: requestBody.userAddress,
        timestamp: new Date().toISOString(),
        hasApiKey: !!process.env.NEXT_PUBLIC_X_API_KEY,
        apiKeyUsed: process.env.NEXT_PUBLIC_X_API_KEY ? 'from-env' : 'fallback',
        apiKeyLength: apiKey.length
      });

      const headers = {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'x-api-key': apiKey,
        'User-Agent': 'LiFi-Frontend/1.0'
      };

      console.log('📋 Request headers:', Object.keys(headers));

      const response = await fetch(`${API_BASE}/natural-request`, {
        method: 'POST',
        headers,
        body: JSON.stringify(requestBody)
      });

      if (!response.ok) {
        const errorText = await response.text();
        console.error('❌ Backend API error:', {
          status: response.status,
          statusText: response.statusText,
          errorText
        });
        
        // Provide specific error message for authentication issues
        if (response.status === 401 || response.status === 403) {
          throw new Error(`Authentication failed. Please check your API key. (${response.status})`);
        }
        
        throw new Error(`Backend error (${response.status}): ${errorText}`);
      }

      const data = await response.json();
      
      console.log('📥 RAW BACKEND RESPONSE:', {
        fullResponse: JSON.stringify(data, null, 2),
        responseKeys: Object.keys(data),
        hasData: !!data.data,
        hasResult: !!data.data?.result,
        resultType: typeof data.data?.result,
        resultContent: data.data?.result
      });

      // Check if the response indicates an error or unsupported operation
      if (typeof data.data?.result === 'string') {
        console.error('❌ Backend returned error message:', data.data.result);
        throw new Error(`Backend error: ${data.data.result}`);
      }

      // Extract the Li.Fi quote from response.data.result
      if (!data.data?.result) {
        console.error('❌ Invalid response structure:', data);
        throw new Error('Invalid response: AI backend did not return a valid quote');
      }

      // Validate that we have a proper Li.Fi quote object
      const result = data.data.result;
      console.log('🔍 VALIDATING QUOTE OBJECT:', {
        isObject: typeof result === 'object',
        hasRoute: !!result.route,
        hasPreview: !!result.preview,
        hasExecutionInfo: !!result.executionInfo,
        resultKeys: Object.keys(result || {}),
        routeKeys: result.route ? Object.keys(result.route) : 'no route'
      });

      if (typeof result !== 'object' || result === null) {
        console.error('❌ Result is not a valid object:', result);
        throw new Error('Invalid quote format: Expected object but got ' + typeof result);
      }

      return {
        success: true,
        data: {
          result: data.data.result // This is the Li.Fi quote object
        }
      };

    } catch (err: any) {
      const errorMessage = err.message || 'Failed to process natural language request';
      setError(errorMessage);
      console.error('❌ Natural language processing failed:', {
        error: err.message,
        prompt,
        userAddress
      });
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const healthCheck = async (): Promise<boolean> => {
    try {
      console.log('🔍 Checking backend health...');
      const response = await fetch(`${API_BASE}/health`, {
        method: 'GET',
        headers: {
          'Accept': 'application/json'
        }
      });
      const isHealthy = response.ok;
      console.log(`${isHealthy ? '✅' : '❌'} Backend health check:`, isHealthy);
      return isHealthy;
    } catch (error) {
      console.error('❌ Backend health check failed:', error);
      return false;
    }
  };

  return {
    getQuote,
    healthCheck,
    loading,
    error
  };
};