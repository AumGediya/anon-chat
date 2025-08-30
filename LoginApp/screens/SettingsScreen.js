import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

export default function SettingsScreen({ navigation }) {
  // State for toggle switches
  const [settings, setSettings] = useState({
    pushNotifications: true,
    newMatches: true,
    messages: true,
    likes: false,
    superLikes: true,
    showOnline: true,
    showDistance: true,
    showAge: true,
    incognitoMode: false,
    readReceipts: true,
    locationServices: true,
    smartPhotos: false,
    boostNotifications: true,
    emailNotifications: false,
  });

  const toggleSetting = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      '⚠️ Delete Account',
      'Are you sure you want to delete your account? This action cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Account Deleted', 'Your account has been deleted.');
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          }
        }
      ]
    );
  };

  const handleLogout = () => {
    Alert.alert(
      '👋 Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Logout', 
          onPress: () => navigation.reset({
            index: 0,
            routes: [{ name: 'Login' }],
          })
        }
      ]
    );
  };

  const SettingItem = ({ title, subtitle, value, onToggle, icon, iconColor }) => (
    <View style={styles.settingItem}>
      <View style={styles.settingLeft}>
        <Ionicons name={icon} size={24} color={iconColor} />
        <View style={styles.settingText}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <Switch
        value={value}
        onValueChange={onToggle}
        trackColor={{ false: '#3a3a3a', true: '#00d2d3' }}
        thumbColor={value ? '#ffffff' : '#999999'}
      />
    </View>
  );

  const SettingButton = ({ title, onPress, icon, iconColor, textColor = 'white' }) => (
    <TouchableOpacity style={styles.settingButton} onPress={onPress}>
      <Ionicons name={icon} size={24} color={iconColor} />
      <Text style={[styles.buttonText, { color: textColor }]}>{title}</Text>
      <Ionicons name="chevron-forward" size={20} color="#999" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        
        {/* Notifications Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔔 Notifications</Text>
          
          <SettingItem
            title="Push Notifications"
            subtitle="Receive notifications on your device"
            value={settings.pushNotifications}
            onToggle={() => toggleSetting('pushNotifications')}
            icon="notifications"
            iconColor="#ff4757"
          />
          
          <SettingItem
            title="New Matches"
            subtitle="Get notified when you have a new match"
            value={settings.newMatches}
            onToggle={() => toggleSetting('newMatches')}
            icon="heart"
            iconColor="#ff4757"
          />
          
          <SettingItem
            title="Messages"
            subtitle="Get notified about new messages"
            value={settings.messages}
            onToggle={() => toggleSetting('messages')}
            icon="chatbubble"
            iconColor="#00d2d3"
          />
          
          <SettingItem
            title="Likes"
            subtitle="Get notified when someone likes you"
            value={settings.likes}
            onToggle={() => toggleSetting('likes')}
            icon="thumbs-up"
            iconColor="#ffa502"
          />
          
          <SettingItem
            title="Super Likes"
            subtitle="Get notified about super likes"
            value={settings.superLikes}
            onToggle={() => toggleSetting('superLikes')}
            icon="star"
            iconColor="#ffa502"
          />
        </View>

        {/* Privacy Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🔒 Privacy</Text>
          
          <SettingItem
            title="Show Online Status"
            subtitle="Let others see when you're online"
            value={settings.showOnline}
            onToggle={() => toggleSetting('showOnline')}
            icon="radio-button-on"
            iconColor="#00d2d3"
          />
          
          <SettingItem
            title="Show Distance"
            subtitle="Display your distance to others"
            value={settings.showDistance}
            onToggle={() => toggleSetting('showDistance')}
            icon="location"
            iconColor="#ff4757"
          />
          
          <SettingItem
            title="Show Age"
            subtitle="Display your age on your profile"
            value={settings.showAge}
            onToggle={() => toggleSetting('showAge')}
            icon="calendar"
            iconColor="#ffa502"
          />
          
          <SettingItem
            title="Incognito Mode"
            subtitle="Browse profiles without being seen"
            value={settings.incognitoMode}
            onToggle={() => toggleSetting('incognitoMode')}
            icon="eye-off"
            iconColor="#747d8c"
          />
        </View>

        {/* Discovery Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Discovery Preferences</Text>
          
          <SettingButton
            title="Age Range"
            onPress={() => Alert.alert('Age Range', 'Set your preferred age range (18-65)')}
            icon="people"
            iconColor="#00d2d3"
          />
          
          <SettingButton
            title="Distance"
            onPress={() => Alert.alert('Distance', 'Set maximum distance (1-100 km)')}
            icon="location"
            iconColor="#ff4757"
          />
          
          <SettingButton
            title="Interested In"
            onPress={() => Alert.alert('Interested In', 'Set your gender preferences')}
            icon="heart"
            iconColor="#ffa502"
          />
        </View>

        {/* Features Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>✨ Features</Text>
          
          <SettingItem
            title="Smart Photos"
            subtitle="Automatically test which photos perform best"
            value={settings.smartPhotos}
            onToggle={() => toggleSetting('smartPhotos')}
            icon="images"
            iconColor="#00d2d3"
          />
          
          <SettingItem
            title="Read Receipts"
            subtitle="See when your messages are read"
            value={settings.readReceipts}
            onToggle={() => toggleSetting('readReceipts')}
            icon="checkmark-done"
            iconColor="#ffa502"
          />
          
          <SettingItem
            title="Location Services"
            subtitle="Allow location access for distance calculation"
            value={settings.locationServices}
            onToggle={() => toggleSetting('locationServices')}
            icon="navigate"
            iconColor="#ff4757"
          />
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>👤 Account</Text>
          
          <SettingButton
            title="Subscription"
            onPress={() => Alert.alert('Subscription', 'Manage your premium subscription')}
            icon="card"
            iconColor="#ffa502"
          />
          
          <SettingButton
            title="Privacy Policy"
            onPress={() => Alert.alert('Privacy Policy', 'View our privacy policy')}
            icon="document-text"
            iconColor="#747d8c"
          />
          
          <SettingButton
            title="Terms of Service"
            onPress={() => Alert.alert('Terms of Service', 'View our terms of service')}
            icon="document"
            iconColor="#747d8c"
          />
          
          <SettingButton
            title="Help & Support"
            onPress={() => Alert.alert('Help & Support', 'Contact our support team')}
            icon="help-circle"
            iconColor="#00d2d3"
          />
        </View>

        {/* Danger Zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>⚠️ Account Actions</Text>
          
          <TouchableOpacity style={styles.dangerButton} onPress={handleLogout}>
            <Ionicons name="log-out" size={24} color="#ff4757" />
            <Text style={styles.dangerButtonText}>Logout</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.dangerButton} onPress={handleDeleteAccount}>
            <Ionicons name="trash" size={24} color="#ff4757" />
            <Text style={styles.dangerButtonText}>Delete Account</Text>
          </TouchableOpacity>
        </View>
        
        <View style={styles.bottomSpacing} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  placeholder: {
    width: 34,
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
  },
  section: {
    marginVertical: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 15,
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 13,
    color: '#999',
  },
  settingButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 15,
    flex: 1,
  },
  dangerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 20,
    paddingVertical: 18,
    borderRadius: 12,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ff4757',
  },
  dangerButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#ff4757',
    marginLeft: 15,
  },
  bottomSpacing: {
    height: 50,
  },
});
