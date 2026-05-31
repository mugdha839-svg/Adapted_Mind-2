/**
 * API Service — Axios instance with auth interceptors
 *
 * All backend API calls go through this instance.
 * Automatically attaches Firebase ID token to requests.
 */
import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import { auth } from '../config/firebase.config';

const API_BASE_URL = process.env.EXPO_PUBLIC_API_BASE_URL ?? 'http://localhost:3001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Request Interceptor ─────────────────────────────────
// Automatically attach Firebase ID token to every request.
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    try {
      const currentUser = auth.currentUser;
      if (currentUser) {
        const idToken = await currentUser.getIdToken();
        config.headers.Authorization = `Bearer ${idToken}`;
      }
    } catch (error) {
      console.error('Failed to get ID token:', error);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ────────────────────────────────
// Standardize error handling.
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<{ message?: string; code?: string }>) => {
    if (error.response) {
      const { status, data } = error.response;

      // Handle specific status codes
      if (status === 401) {
        // Token expired or invalid — user will be redirected by auth listener
        console.warn('Authentication expired');
      } else if (status === 429) {
        console.warn('Rate limited:', data?.message);
      }

      // Create a user-friendly error
      const message = data?.message ?? getDefaultErrorMessage(status);
      const enhancedError = new Error(message);
      (enhancedError as { statusCode?: number }).statusCode = status;
      (enhancedError as { code?: string }).code = data?.code ?? 'API_ERROR';
      return Promise.reject(enhancedError);
    }

    if (error.code === 'ECONNABORTED') {
      return Promise.reject(new Error('Request timed out. Please try again.'));
    }

    return Promise.reject(new Error('Network error. Please check your connection.'));
  }
);

function getDefaultErrorMessage(status: number): string {
  const messages: Record<number, string> = {
    400: 'Invalid request. Please check your input.',
    401: 'Session expired. Please log in again.',
    403: 'You do not have permission to perform this action.',
    404: 'The requested resource was not found.',
    429: 'Too many requests. Please wait a moment.',
    500: 'Server error. Please try again later.',
  };
  return messages[status] ?? 'Something went wrong. Please try again.';
}

export { api };
