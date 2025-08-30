import React, { useState, useRef } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  TextInput,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ApiService from '../services/api';
import userStatusTracker from '../services/UserStatusTracker';

export default function SignupScreen({ navigation }) {
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    age: '',
    location: '',
    interests: '',
    password: '',
    confirmPassword: '',
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [imageLoadError, setImageLoadError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Refs for input fields
  const nameInputRef = useRef(null);
  const mobileInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const ageInputRef = useRef(null);
  const locationInputRef = useRef(null);
  const interestsInputRef = useRef(null);
  const passwordInputRef = useRef(null);
  const confirmPasswordInputRef = useRef(null);

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateForm = () => {
    if (!formData.name.trim()) {
      Alert.alert('❌ Error', 'Please enter your name');
      return false;
    }
    if (!formData.mobile.trim()) {
      Alert.alert('❌ Error', 'Please enter your mobile number');
      return false;
    }
    if (formData.mobile.length < 10) {
      Alert.alert('❌ Error', 'Please enter a valid mobile number');
      return false;
    }
    if (!formData.password) {
      Alert.alert('❌ Error', 'Please enter a password');
      return false;
    }
    if (formData.password.length < 6) {
      Alert.alert('❌ Error', 'Password must be at least 6 characters long');
      return false;
    }
    if (formData.password !== formData.confirmPassword) {
      Alert.alert('❌ Error', 'Passwords do not match');
      return false;
    }
    return true;
  };

  const handleSignup = async () => {
    if (validateForm()) {
      setIsLoading(true);
      try {
        console.log('Sending signup data to backend:', formData);
        
        // Call the API service
        const response = await ApiService.signup(formData);
        
        console.log('Signup successful:', response);
        
        // Store signup data for profile access
        const signupData = {
          ...formData,
          id: response.id,
          created_at: response.created_at
        };
        
        // In a real app, you'd store this in AsyncStorage
        // await AsyncStorage.setItem('signupData', JSON.stringify(signupData));
        // await AsyncStorage.setItem('userToken', response.access_token);
        
        // For demo purposes, we'll pass the data through navigation
        Alert.alert(
          '🎉 Success!', 
          `✅ Account created successfully!\n\nWelcome ${response.name} to our community!`,
          [
            {
              text: '🚀 Continue',
              onPress: () => {
                // Create a demo token for tracking
                const demoToken = 'demo-token-' + Date.now();
                
                // Start tracking user status
                userStatusTracker.startTracking(demoToken);
                
                // Navigate to main screen with signup data
                navigation.reset({
                  index: 0,
                  routes: [
                    { 
                      name: 'Main', 
                      params: { 
                        signupData: signupData,
                        userToken: demoToken
                      } 
                    }
                  ],
                });
              }
            }
          ]
        );
      } catch (error) {
        console.error('Signup failed:', error);
        
        // Handle specific error cases
        let errorMessage = 'Failed to create account. Please try again.';
        
        if (error.message.includes('Mobile number already registered')) {
          errorMessage = 'This mobile number is already registered. Please use a different number or try logging in.';
        } else if (error.message.includes('validation')) {
          errorMessage = 'Please check your input and try again.';
        }
        
        Alert.alert('❌ Signup Failed', errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleBackToLogin = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity style={styles.backButton} onPress={handleBackToLogin}>
              <Ionicons name="arrow-back" size={24} color="white" />
            </TouchableOpacity>
            <View style={styles.logoContainer}>
              {!imageLoadError && (
                <Image 
                  source={require('../assets/company.png')} 
                  style={styles.companyLogo}
                  resizeMode="contain"
                  onError={(error) => {
                    console.log('Image failed to load:', error);
                    setImageLoadError(true);
                  }}
                />
              )}
              {imageLoadError && (
                <View style={styles.logoFallback}>
                  <Ionicons name="business" size={40} color="#ff4757" />
                </View>
              )}
              <Ionicons name="heart" size={30} color="#ff4757" style={styles.heartIcon} />
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Create Account</Text>
          <Text style={styles.subtitle}>Join us and find your spark!</Text>

          {/* Form */}
          <View style={styles.formContainer}>
            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Full Name <Text style={styles.requiredText}>*</Text></Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="person" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={nameInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="Enter your full name"
                  placeholderTextColor="#999"
                  value={formData.name}
                  onChangeText={(value) => handleInputChange('name', value)}
                  autoCapitalize="words"
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => mobileInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Mobile Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Mobile Number <Text style={styles.requiredText}>*</Text></Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="call" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={mobileInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="Enter your mobile number"
                  placeholderTextColor="#999"
                  value={formData.mobile}
                  onChangeText={(value) => handleInputChange('mobile', value)}
                  keyboardType="phone-pad"
                  maxLength={15}
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => emailInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Email Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Email Address</Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="mail" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={emailInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="Enter your email address"
                  placeholderTextColor="#999"
                  value={formData.email}
                  onChangeText={(value) => handleInputChange('email', value)}
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => ageInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Age Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Age</Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="calendar" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={ageInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="Enter your age"
                  placeholderTextColor="#999"
                  value={formData.age}
                  onChangeText={(value) => handleInputChange('age', value)}
                  keyboardType="numeric"
                  maxLength={3}
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => locationInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Location Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Location</Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="location" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={locationInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="Enter your location"
                  placeholderTextColor="#999"
                  value={formData.location}
                  onChangeText={(value) => handleInputChange('location', value)}
                  autoCapitalize="words"
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => interestsInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Interests Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Interests</Text>
              <View style={styles.inputWithIcon}>
                <Ionicons name="heart" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={interestsInputRef}
                  style={styles.textInputWithIcon}
                  placeholder="e.g., Music, Travel, Technology"
                  placeholderTextColor="#999"
                  value={formData.interests}
                  onChangeText={(value) => handleInputChange('interests', value)}
                  autoCapitalize="words"
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => passwordInputRef.current?.focus()}
                />
              </View>
            </View>

            {/* Password Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Password <Text style={styles.requiredText}>*</Text></Text>
              <View style={styles.passwordContainer}>
                <Ionicons name="lock-closed" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={passwordInputRef}
                  style={styles.passwordInput}
                  placeholder="Enter your password"
                  placeholderTextColor="#999"
                  value={formData.password}
                  onChangeText={(value) => handleInputChange('password', value)}
                  secureTextEntry={!showPassword}
                  autoCorrect={false}
                  returnKeyType="next"
                  blurOnSubmit={false}
                  onSubmitEditing={() => confirmPasswordInputRef.current?.focus()}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowPassword(!showPassword)}
                >
                  <Ionicons 
                    name={showPassword ? 'eye-off' : 'eye'} 
                    size={20} 
                    color={showPassword ? "#ff4757" : "#999"} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Confirm Password Input */}
            <View style={styles.inputContainer}>
              <Text style={styles.inputLabel}>Confirm Password <Text style={styles.requiredText}>*</Text></Text>
              <View style={styles.passwordContainer}>
                <Ionicons name="lock-closed" size={20} color="#ff4757" style={styles.inputIcon} />
                <TextInput
                  ref={confirmPasswordInputRef}
                  style={styles.passwordInput}
                  placeholder="Confirm your password"
                  placeholderTextColor="#999"
                  value={formData.confirmPassword}
                  onChangeText={(value) => handleInputChange('confirmPassword', value)}
                  secureTextEntry={!showConfirmPassword}
                  autoCorrect={false}
                  returnKeyType="done"
                  blurOnSubmit={true}
                  onSubmitEditing={handleSignup}
                />
                <TouchableOpacity
                  style={styles.eyeButton}
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                >
                  <Ionicons 
                    name={showConfirmPassword ? 'eye-off' : 'eye'} 
                    size={20} 
                    color={showConfirmPassword ? "#ff4757" : "#999"} 
                  />
                </TouchableOpacity>
              </View>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity 
              style={[styles.signupButton, isLoading && styles.signupButtonDisabled]} 
              onPress={handleSignup}
              disabled={isLoading}
            >
              {isLoading ? (
                <ActivityIndicator size="small" color="white" style={styles.buttonIcon} />
              ) : (
                <Ionicons name="person-add" size={22} color="white" style={styles.buttonIcon} />
              )}
              <Text style={styles.signupButtonText}>
                {isLoading ? 'Creating Account...' : 'Create Account'}
              </Text>
            </TouchableOpacity>

            {/* Login Link */}
            <View style={styles.loginLinkContainer}>
              <Text style={styles.loginLinkText}>
                Already have an account?{' '}
                <Text style={styles.loginLink} onPress={handleBackToLogin}>
                  🚪 Log in
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
    paddingHorizontal: 30,
    paddingVertical: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    position: 'relative',
  },
  backButton: {
    position: 'absolute',
    left: 0,
    padding: 10,
  },
  logoContainer: {
    alignItems: 'center',
  },
  companyLogo: {
    width: 80,
    height: 80,
    marginBottom: 5,
    backgroundColor: 'transparent',
  },
  logoFallback: {
    width: 80,
    height: 80,
    marginBottom: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 40,
    borderWidth: 2,
    borderColor: '#ff4757',
  },
  heartIcon: {
    marginTop: -5,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 40,
  },
  formContainer: {
    flex: 1,
  },
  inputContainer: {
    marginBottom: 20,
    zIndex: 1,
  },
  inputLabel: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    marginBottom: 8,
  },
  requiredText: {
    color: '#ff4757',
    fontSize: 16,
    fontWeight: 'bold',
  },
  textInput: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    color: 'white',
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    minHeight: 48,
  },
  inputIcon: {
    paddingLeft: 16,
    paddingRight: 12,
  },
  textInputWithIcon: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 16,
    color: 'white',
    fontSize: 16,
    minHeight: 48,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    minHeight: 48,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    paddingRight: 0,
    color: 'white',
    fontSize: 16,
    minHeight: 48,
  },
  eyeButton: {
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  signupButton: {
    backgroundColor: '#ff4757',
    paddingVertical: 16,
    borderRadius: 25,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 20,
    flexDirection: 'row',
    justifyContent: 'center',
    shadowColor: '#ff4757',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  signupButtonDisabled: {
    backgroundColor: '#666',
    shadowOpacity: 0.1,
  },

  buttonIcon: {
    marginRight: 8,
  },
  signupButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  loginLinkContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  loginLinkText: {
    color: '#ccc',
    fontSize: 14,
  },
  loginLink: {
    color: '#ff4757',
    fontWeight: '600',
  },
});
