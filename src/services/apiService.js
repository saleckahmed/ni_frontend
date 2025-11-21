import axios from "axios";
import authService from "./authService";
import { AUTH_ENDPOINTS, BASE_URL } from "../api/apiEndPoints";

/**
 * Create axios instance with base config
 */
const apiClient = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  
});

/**
 * REQUEST INTERCEPTOR
 * Automatically attaches access token to every request
 */
apiClient.interceptors.request.use(
  (config) => {
    const token = authService.getAccessToken();
    if (token) {
      // Add Bearer token to request headers
      config.headers.Authorization = `Bearer ${token}`;
    }

    // FIX FOR DELETE & PUT:
    // Axios treats DELETE differently — ensure headers always exist
    config.headers = {
      ...config.headers,
      "Content-Type": "application/json",
    };

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * RESPONSE INTERCEPTOR
 * Handles automatic token refresh when receiving 401 Unauthorized
 */
apiClient.interceptors.response.use(
  (response) => response, // Return successful response
  async (error) => {
    const originalRequest = error.config || {};

    // If we get a 401 Unauthorized AND we have not retried yet
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true; // Prevent infinite loops

      try {
        const refreshToken = authService.getRefreshToken();

        // If no refresh token → force login
        if (!refreshToken) {
          authService.clearTokens();
          window.location.href = "/login";
          return Promise.reject(error);
        }

        /**
         * Request a new access token
         */
        const response = await axios.post(`${BASE_URL}${AUTH_ENDPOINTS.ref}`, {
          refreshToken: refreshToken,
        });

        const { accessToken, refreshToken: newRefreshToken } = response.data;

        // Save new tokens
        authService.setTokens(accessToken, newRefreshToken);

        /**
         * FIX FOR DELETE & PUT:
         * These methods can lose headers or config
         */
        originalRequest.headers = {
          ...originalRequest.headers,
          Authorization: `Bearer ${accessToken}`,
        };

        /**
         * Retry the original request with new token
         */
        return apiClient(originalRequest);
      } catch (refreshError) {
        // If refresh fails → log out
        authService.clearTokens();
        window.location.href = "/login";
        return Promise.reject(refreshError);
      }
    }

    // Reject if not 401 or retry failed
    return Promise.reject(error);
  }
);

export default apiClient;
