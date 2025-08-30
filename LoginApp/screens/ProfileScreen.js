import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  TextInput,
  Alert,
  ActivityIndicator,
  Image,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ApiService from '../services/api';
import userStatusTracker from '../services/UserStatusTracker';

export default function ProfileScreen({ navigation, signupData, userToken }) {
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [userProfile, setUserProfile] = useState({
    name: '',
    mobile: '',
    email: '',
    bio: '',
    age: '',
    location: '',
    interests: '',
  });
  const [originalProfile, setOriginalProfile] = useState({});

  // Load user profile data from backend or signup data
  useEffect(() => {
    loadUserProfile();
  }, [signupData, userToken]);

  const loadUserProfile = async () => {
    setIsLoading(true);
    try {
      // First, try to use signup data if available
      if (signupData) {
        console.log('Using signup data for profile:', signupData);
        const profile = {
          name: signupData.name || '',
          mobile: signupData.mobile || '',
          email: signupData.email || '',
          bio: signupData.bio || '',
          age: signupData.age ? signupData.age.toString() : '',
          location: signupData.location || '',
          interests: signupData.interests || '',
        };
        setUserProfile(profile);
        setOriginalProfile(profile);
        setIsLoading(false);
        return;
      }

      // If no signup data, try to get from backend
      if (userToken && userToken !== 'mock-token') {
        const userData = await ApiService.getUserInfo(userToken);
        
        const profile = {
          name: userData.name || '',
          mobile: userData.mobile || '',
          email: userData.email || '',
          bio: userData.bio || '',
          age: userData.age ? userData.age.toString() : '',
          location: userData.location || '',
          interests: userData.interests || '',
        };
        
        setUserProfile(profile);
        setOriginalProfile(profile);
      } else {
        // Fallback to mock data for demo
        const mockProfile = {
          name: 'John Doe',
          mobile: '1234567890',
          email: 'john.doe@example.com',
          bio: 'Passionate about technology and innovation. Love exploring new places and meeting interesting people.',
          age: '28',
          location: 'New York, NY',
          interests: 'Technology, Travel, Photography, Music',
        };
        setUserProfile(mockProfile);
        setOriginalProfile(mockProfile);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
      // Fallback to mock data for demo
      const mockProfile = {
        name: 'John Doe',
        mobile: '1234567890',
        email: 'john.doe@example.com',
        bio: 'Passionate about technology and innovation. Love exploring new places and meeting interesting people.',
        age: '28',
        location: 'New York, NY',
        interests: 'Technology, Travel, Photography, Music',
      };
      setUserProfile(mockProfile);
      setOriginalProfile(mockProfile);
    } finally {
      setIsLoading(false);
    }
  };



  const handleInputChange = (field, value) => {
    userStatusTracker.updateActivity();
    setUserProfile(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleEdit = () => {
    userStatusTracker.updateActivity();
    setIsEditing(true);
  };

  const handleCancel = () => {
    userStatusTracker.updateActivity();
    setUserProfile(originalProfile);
    setIsEditing(false);
  };

  const handleSave = async () => {
    userStatusTracker.updateActivity();
    setIsSaving(true);
    try {
      // Prepare profile data for API
      const profileData = {
        name: userProfile.name,
        email: userProfile.email,
        bio: userProfile.bio,
        age: userProfile.age ? parseInt(userProfile.age) : null,
        location: userProfile.location,
        interests: userProfile.interests,
      };

      // Use the token passed from navigation or fallback to mock token
      const token = userToken || 'mock-token';
      
      const updatedUser = await ApiService.updateProfile(profileData, token);
      
      setOriginalProfile(userProfile);
      setIsEditing(false);
      Alert.alert('✅ Success', 'Profile updated successfully!');
    } catch (error) {
      console.error('Save profile error:', error);
      Alert.alert('❌ Error', 'Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(
      '🚪 Logout',
      'Are you sure you want to logout?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            // Navigate back to login screen
            navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  const renderField = (label, field, placeholder, keyboardType = 'default', multiline = false) => (
    <View style={styles.fieldContainer}>
      <Text style={styles.fieldLabel}>{label}</Text>
      {isEditing ? (
        <TextInput
          style={[styles.inputField, multiline && styles.multilineInput]}
          value={userProfile[field]}
          onChangeText={(value) => handleInputChange(field, value)}
          placeholder={placeholder}
          placeholderTextColor="#999"
          keyboardType={keyboardType}
          multiline={multiline}
          numberOfLines={multiline ? 3 : 1}
          autoCapitalize={field === 'name' ? 'words' : 'none'}
          autoCorrect={false}
        />
      ) : (
        <View style={styles.displayField}>
          <Text style={styles.displayText}>
            {userProfile[field] || 'Not specified'}
          </Text>
        </View>
      )}
    </View>
  );

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff4757" />
          <Text style={styles.loadingText}>Loading profile...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton} 
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile</Text>
        <TouchableOpacity 
          style={styles.logoutButton} 
          onPress={handleLogout}
        >
          <Ionicons name="log-out-outline" size={24} color="#ff4757" />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Profile Picture Section */}
        <View style={styles.profilePictureSection}>
          <View style={styles.profilePictureContainer}>
            <View style={styles.profilePicture}>
              <Ionicons name="person" size={60} color="#ff4757" />
            </View>
            {isEditing && (
              <TouchableOpacity style={styles.editPictureButton}>
                <Ionicons name="camera" size={20} color="white" />
              </TouchableOpacity>
            )}
          </View>
          <Text style={styles.profileName}>{userProfile.name}</Text>
          <Text style={styles.profileSubtitle}>Member since 2024</Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionButtons}>
          {!isEditing ? (
            <TouchableOpacity style={styles.editButton} onPress={handleEdit}>
              <Ionicons name="create-outline" size={20} color="white" />
              <Text style={styles.editButtonText}>Edit Profile</Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.editActions}>
              <TouchableOpacity 
                style={styles.cancelButton} 
                onPress={handleCancel}
                disabled={isSaving}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.saveButton, isSaving && styles.saveButtonDisabled]} 
                onPress={handleSave}
                disabled={isSaving}
              >
                {isSaving ? (
                  <ActivityIndicator size="small" color="white" />
                ) : (
                  <Ionicons name="checkmark" size={20} color="white" />
                )}
                <Text style={styles.saveButtonText}>
                  {isSaving ? 'Saving...' : 'Save'}
                </Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        {/* Profile Fields */}
        <View style={styles.profileFields}>
          {renderField('Full Name', 'name', 'Enter your full name')}
          {renderField('Mobile Number', 'mobile', 'Enter mobile number', 'phone-pad')}
          {renderField('Email', 'email', 'Enter email address', 'email-address')}
          {renderField('Age', 'age', 'Enter your age', 'numeric')}
          {renderField('Location', 'location', 'Enter your location')}
          {renderField('Bio', 'bio', 'Tell us about yourself...', 'default', true)}
          {renderField('Interests', 'interests', 'Enter your interests...', 'default', true)}
        </View>

        {/* Account Settings */}
        <View style={styles.settingsSection}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          
          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="lock-closed" size={24} color="#ff4757" />
              <Text style={styles.settingText}>Change Password</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="notifications" size={24} color="#ff4757" />
              <Text style={styles.settingText}>Notification Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <Ionicons name="shield-checkmark" size={24} color="#ff4757" />
              <Text style={styles.settingText}>Privacy Settings</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: 'white',
    fontSize: 16,
    marginTop: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
  },
  logoutButton: {
    padding: 8,
  },
  content: {
    flex: 1,
  },
  profilePictureSection: {
    alignItems: 'center',
    paddingVertical: 30,
    paddingHorizontal: 20,
  },
  profilePictureContainer: {
    position: 'relative',
    marginBottom: 15,
  },
  profilePicture: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#ff4757',
  },
  editPictureButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    backgroundColor: '#ff4757',
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 3,
    borderColor: '#1a1a1a',
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 5,
  },
  profileSubtitle: {
    fontSize: 14,
    color: '#999',
  },
  actionButtons: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  editButton: {
    backgroundColor: '#ff4757',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  editButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  editActions: {
    flexDirection: 'row',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#333',
    paddingVertical: 12,
    borderRadius: 25,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#ff4757',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 25,
    gap: 8,
  },
  saveButtonDisabled: {
    opacity: 0.6,
  },
  saveButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  profileFields: {
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  fieldContainer: {
    marginBottom: 20,
  },
  fieldLabel: {
    color: '#999',
    fontSize: 14,
    marginBottom: 8,
    fontWeight: '500',
  },
  inputField: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: 'white',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    minHeight: 48,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
    paddingTop: 14,
  },
  displayField: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    minHeight: 48,
    justifyContent: 'center',
  },
  displayText: {
    color: 'white',
    fontSize: 16,
  },
  settingsSection: {
    paddingHorizontal: 20,
    marginBottom: 30,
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
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 10,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  settingText: {
    color: 'white',
    fontSize: 16,
  },
});
