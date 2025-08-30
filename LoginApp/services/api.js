// API service for LoginApp backend communication

// For React Native, we need to use the computer's IP address instead of localhost
const API_BASE_URL = 'http://192.168.2.73:8000'; // Your computer's IP address

// Fallback to localhost for development (uncomment if needed)
// const API_BASE_URL = 'http://localhost:8000';

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

// API service class
class ApiService {
  // Signup user
  static async signup(userData) {
    try {
      const response = await fetch(`${API_BASE_URL}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: userData.name,
          mobile: userData.mobile,
          password: userData.password,
          confirm_password: userData.confirmPassword,
        }),
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Signup error:', error);
      throw error;
    }
  }

  // Login user
  static async login(credentials) {
    try {
      const response = await fetch(`${API_BASE_URL}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          mobile: credentials.mobile,
          password: credentials.password,
        }),
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  // Get current user info
  static async getUserInfo(token) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/me`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Get user info error:', error);
      throw error;
    }
  }

  // Health check
  static async healthCheck() {
    try {
      const response = await fetch(`${API_BASE_URL}/health`);
      return await handleResponse(response);
    } catch (error) {
      console.error('Health check error:', error);
      throw error;
    }
  }

  // Update user profile
  static async updateProfile(profileData, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/me/profile`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(profileData),
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Update profile error:', error);
      throw error;
    }
  }

  // Update online status
  static async updateOnlineStatus(isOnline, token) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/me/online-status`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ is_online: isOnline }),
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Update online status error:', error);
      throw error;
    }
  }

  // Get online users
  static async getOnlineUsers(token, limit = 50) {
    try {
      const response = await fetch(`${API_BASE_URL}/users/online?limit=${limit}`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
      });

      return await handleResponse(response);
    } catch (error) {
      console.error('Get online users error:', error);
      throw error;
    }
  }
}

export default ApiService;
