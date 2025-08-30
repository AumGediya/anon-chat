import { AppState } from 'react-native';
import ApiService from './api';

class UserStatusTracker {
  constructor() {
    this.userToken = null;
    this.isTracking = false;
    this.appState = AppState.currentState;
    this.lastActiveTime = Date.now();
    this.inactivityTimeout = null;
    this.heartbeatInterval = null;
    
    // Inactivity threshold (5 minutes)
    this.INACTIVITY_THRESHOLD = 5 * 60 * 1000;
    
    // Heartbeat interval (30 seconds)
    this.HEARTBEAT_INTERVAL = 30 * 1000;
  }

  // Initialize tracking for a user
  startTracking(userToken) {
    if (this.isTracking) {
      this.stopTracking();
    }

    this.userToken = userToken;
    this.isTracking = true;
    this.lastActiveTime = Date.now();

    // Set user as online initially
    this.setUserOnline();

    // Start app state listener
    this.setupAppStateListener();

    // Start heartbeat
    this.startHeartbeat();

    // Start inactivity monitoring
    this.startInactivityMonitoring();

    console.log('UserStatusTracker: Started tracking for user');
  }

  // Stop tracking
  stopTracking() {
    if (!this.isTracking) return;

    this.isTracking = false;
    this.userToken = null;

    // Clear intervals
    if (this.heartbeatInterval) {
      clearInterval(this.heartbeatInterval);
      this.heartbeatInterval = null;
    }

    if (this.inactivityTimeout) {
      clearTimeout(this.inactivityTimeout);
      this.inactivityTimeout = null;
    }

    // Remove app state listener
    this.removeAppStateListener();

    // Set user as offline
    this.setUserOffline();

    console.log('UserStatusTracker: Stopped tracking');
  }

  // Update last active time (call this on user interactions)
  updateActivity() {
    if (!this.isTracking) return;

    this.lastActiveTime = Date.now();
    
    // If user was inactive, set them back to online
    this.setUserOnline();
    
    // Reset inactivity timeout
    this.resetInactivityTimeout();
  }

  // Setup app state listener
  setupAppStateListener() {
    AppState.addEventListener('change', this.handleAppStateChange);
  }

  // Remove app state listener
  removeAppStateListener() {
    AppState.removeEventListener('change', this.handleAppStateChange);
  }

  // Handle app state changes
  handleAppStateChange = (nextAppState) => {
    if (!this.isTracking) return;

    if (this.appState.match(/inactive|background/) && nextAppState === 'active') {
      // App came to foreground
      console.log('UserStatusTracker: App became active');
      this.updateActivity();
      this.setUserOnline();
    } else if (this.appState === 'active' && nextAppState.match(/inactive|background/)) {
      // App went to background
      console.log('UserStatusTracker: App went to background');
      this.setUserOffline();
    }

    this.appState = nextAppState;
  }

  // Start heartbeat to keep user online
  startHeartbeat() {
    this.heartbeatInterval = setInterval(() => {
      if (this.isTracking && this.isUserActive()) {
        this.setUserOnline();
      }
    }, this.HEARTBEAT_INTERVAL);
  }

  // Start inactivity monitoring
  startInactivityMonitoring() {
    this.resetInactivityTimeout();
  }

  // Reset inactivity timeout
  resetInactivityTimeout() {
    if (this.inactivityTimeout) {
      clearTimeout(this.inactivityTimeout);
    }

    this.inactivityTimeout = setTimeout(() => {
      if (this.isTracking) {
        console.log('UserStatusTracker: User inactive, setting offline');
        this.setUserOffline();
      }
    }, this.INACTIVITY_THRESHOLD);
  }

  // Check if user is active (within inactivity threshold)
  isUserActive() {
    const timeSinceLastActivity = Date.now() - this.lastActiveTime;
    return timeSinceLastActivity < this.INACTIVITY_THRESHOLD;
  }

  // Set user as online
  async setUserOnline() {
    if (!this.userToken || !this.isTracking) return;

    try {
      await ApiService.updateOnlineStatus(true, this.userToken);
      console.log('UserStatusTracker: User set as online');
    } catch (error) {
      console.error('UserStatusTracker: Failed to set user online:', error);
    }
  }

  // Set user as offline
  async setUserOffline() {
    if (!this.userToken) return;

    try {
      await ApiService.updateOnlineStatus(false, this.userToken);
      console.log('UserStatusTracker: User set as offline');
    } catch (error) {
      console.error('UserStatusTracker: Failed to set user offline:', error);
    }
  }

  // Get current tracking status
  getTrackingStatus() {
    return {
      isTracking: this.isTracking,
      userToken: this.userToken,
      lastActiveTime: this.lastActiveTime,
      isActive: this.isUserActive(),
      appState: this.appState
    };
  }
}

// Create singleton instance
const userStatusTracker = new UserStatusTracker();

export default userStatusTracker;
