import { useEffect } from 'react';
import { AppState } from 'react-native';
import userStatusTracker from '../services/UserStatusTracker';

export const useActivityTracking = () => {
  useEffect(() => {
    const handleAppStateChange = (nextAppState) => {
      if (nextAppState === 'active') {
        // App became active, update activity
        userStatusTracker.updateActivity();
      }
    };

    // Listen for app state changes
    const subscription = AppState.addEventListener('change', handleAppStateChange);

    return () => {
      subscription?.remove();
    };
  }, []);

  // Function to track user interactions
  const trackActivity = () => {
    userStatusTracker.updateActivity();
  };

  return { trackActivity };
};
