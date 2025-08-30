import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import userStatusTracker from '../services/UserStatusTracker';

export default function StatusIndicator() {
  const [status, setStatus] = useState({
    isTracking: false,
    isActive: false,
    appState: 'unknown'
  });

  useEffect(() => {
    const updateStatus = () => {
      const trackingStatus = userStatusTracker.getTrackingStatus();
      setStatus(trackingStatus);
    };

    // Update status immediately
    updateStatus();

    // Update status every 5 seconds
    const interval = setInterval(updateStatus, 5000);

    return () => clearInterval(interval);
  }, []);

  if (!status.isTracking) {
    return null; // Don't show indicator if not tracking
  }

  return (
    <View style={styles.container}>
      <View style={[styles.dot, status.isActive ? styles.online : styles.offline]} />
      <Text style={styles.text}>
        {status.isActive ? 'Online' : 'Offline'}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1000,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 6,
  },
  online: {
    backgroundColor: '#00d2d3',
  },
  offline: {
    backgroundColor: '#ff4757',
  },
  text: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
});
