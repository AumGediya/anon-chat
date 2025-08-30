import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  Image,
  TextInput,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import ApiService from '../services/api';
import userStatusTracker from '../services/UserStatusTracker';

export default function LoginScreen({ navigation }) {
  const [imageLoadError, setImageLoadError] = useState(false);
  const [isLoginMode, setIsLoginMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loginData, setLoginData] = useState({
    mobile: '',
    password: '',
  });

  const handleInputChange = (field, value) => {
    setLoginData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const validateLoginForm = () => {
    if (!loginData.mobile.trim()) {
      Alert.alert('❌ Error', 'Please enter your mobile number');
      return false;
    }
    if (loginData.mobile.length < 10) {
      Alert.alert('❌ Error', 'Please enter a valid mobile number');
      return false;
    }
    if (!loginData.password) {
      Alert.alert('❌ Error', 'Please enter your password');
      return false;
    }
    return true;
  };

  const handleLogin = async () => {
    if (validateLoginForm()) {
      setIsLoading(true);
      try {
        console.log('Attempting login with:', loginData);
        
        const response = await ApiService.login(loginData);
        
        console.log('Login successful:', response);
        
        // Create a demo token for tracking (in real app, use response.access_token)
        const demoToken = 'demo-token-' + Date.now();
        
        // Start tracking user status
        userStatusTracker.startTracking(demoToken);
        
        Alert.alert(
          '🎉 Welcome Back!', 
          '✅ Login successful!',
          [
            {
              text: '🚀 Continue',
              onPress: () => navigation.navigate('Main', { userToken: demoToken })
            }
          ]
        );
      } catch (error) {
        console.error('Login failed:', error);
        
        let errorMessage = 'Login failed. Please check your credentials and try again.';
        
        if (error.message.includes('Incorrect mobile number or password')) {
          errorMessage = 'Incorrect mobile number or password. Please try again.';
        }
        
        Alert.alert('❌ Login Failed', errorMessage);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const handleCreateAccount = () => {
    navigation.navigate('Signup');
  };

  const handlePhoneLogin = () => {
    setIsLoginMode(!isLoginMode);
  };

  const handleGoogleLogin = () => {
    // Navigate to main screen after Google login
    console.log('Google login pressed');
    navigation.navigate('Main');
  };

  const handleFacebookLogin = () => {
    // Dummy function for Facebook login
    console.log('Facebook login pressed');
  };

  const handleTermsOfService = () => {
    // Dummy function - would open terms of service
    console.log('Terms of Service pressed');
  };

  const handlePrivacyPolicy = () => {
    // Dummy function - would open privacy policy
    console.log('Privacy Policy pressed');
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          <View style={styles.content}>
            {/* Company Logo */}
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
            </View>

            {/* Title */}
            <Text style={styles.title}>Find your spark.</Text>
            
            {/* Subtitle */}
            <Text style={styles.subtitle}>
              Discover and connect with people{'\n'}who share your vibe.
            </Text>

            {/* Login Form */}
            {isLoginMode && (
              <View style={styles.loginForm}>
                {/* Mobile Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Mobile Number <Text style={styles.requiredText}>*</Text></Text>
                  <View style={styles.inputWithIcon}>
                    <Ionicons name="call" size={20} color="#ff4757" style={styles.inputIcon} />
                    <TextInput
                      style={styles.textInputWithIcon}
                      placeholder="Enter your mobile number"
                      placeholderTextColor="#999"
                      value={loginData.mobile}
                      onChangeText={(value) => handleInputChange('mobile', value)}
                      keyboardType="phone-pad"
                      maxLength={15}
                    />
                  </View>
                </View>

                {/* Password Input */}
                <View style={styles.inputContainer}>
                  <Text style={styles.inputLabel}>Password <Text style={styles.requiredText}>*</Text></Text>
                  <View style={styles.passwordContainer}>
                    <Ionicons name="lock-closed" size={20} color="#ff4757" style={styles.inputIcon} />
                    <TextInput
                      style={styles.passwordInput}
                      placeholder="Enter your password"
                      placeholderTextColor="#999"
                      value={loginData.password}
                      onChangeText={(value) => handleInputChange('password', value)}
                      secureTextEntry={!showPassword}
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

                {/* Login Button */}
                <TouchableOpacity 
                  style={[styles.loginButton, isLoading && styles.loginButtonDisabled]} 
                  onPress={handleLogin}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <ActivityIndicator size="small" color="white" style={styles.buttonIcon} />
                  ) : (
                    <Ionicons name="log-in" size={22} color="white" style={styles.buttonIcon} />
                  )}
                  <Text style={styles.loginButtonText}>
                    {isLoading ? 'Logging in...' : 'Log In'}
                  </Text>
                </TouchableOpacity>
              </View>
            )}

            {/* Create Account Button */}
            {!isLoginMode && (
              <TouchableOpacity style={styles.primaryButton} onPress={handleCreateAccount}>
                <Text style={styles.buttonEmoji}>👤</Text>
                <Text style={styles.primaryButtonText}>Create an account</Text>
              </TouchableOpacity>
            )}

            {/* Separator */}
            <View style={styles.separatorContainer}>
              <View style={styles.separatorLine} />
              <Text style={styles.separatorText}>or</Text>
              <View style={styles.separatorLine} />
            </View>

            {/* Phone Login Button */}
            <TouchableOpacity style={styles.socialButton} onPress={handlePhoneLogin}>
              <View style={styles.phoneIconContainer}>
                <Text style={styles.phoneEmoji}>📞</Text>
              </View>
              <Text style={styles.socialButtonText}>
                {isLoginMode ? 'Back to options' : 'Continue with Phone Number'}
              </Text>
            </TouchableOpacity>

            {/* Social Login Buttons */}
            <TouchableOpacity style={styles.socialButton} onPress={handleGoogleLogin}>
              <View style={styles.googleIconContainer}>
                <Text style={styles.googleIcon}>G</Text>
              </View>
              <Text style={styles.socialButtonText}>Google</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.socialButton} onPress={handleFacebookLogin}>
              <View style={styles.facebookIconContainer}>
                <Text style={styles.facebookIcon}>f</Text>
              </View>
              <Text style={styles.socialButtonText}>Facebook</Text>
            </TouchableOpacity>

            {/* Legal Text */}
            <View style={styles.legalContainer}>
              <Text style={styles.legalText}>
                By continuing, you agree to our{' '}
                <Text style={styles.linkText} onPress={handleTermsOfService}>
                  📋 Terms of Service
                </Text>
                . See how we use your data in our{' '}
                <Text style={styles.linkText} onPress={handlePrivacyPolicy}>
                  🔒 Privacy Policy
                </Text>
                .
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
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 20,
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    width: '100%',
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  companyLogo: {
    width: 120,
    height: 120,
    marginBottom: 10,
    backgroundColor: 'transparent',
  },
  logoFallback: {
    width: 120,
    height: 120,
    marginBottom: 10,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 60,
    borderWidth: 2,
    borderColor: '#ff4757',
  },
  heartIcon: {
    marginTop: -10,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  subtitle: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: '#ff4757',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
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
  buttonEmoji: {
    fontSize: 20,
    marginRight: 8,
  },
  primaryButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
  phoneEmoji: {
    fontSize: 16,
    color: 'white',
  },
  loginForm: {
    width: '100%',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  inputLabel: {
    color: '#999',
    fontSize: 14,
    marginBottom: 8,
  },
  requiredText: {
    color: '#ff4757',
  },
  inputWithIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  textInputWithIcon: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    paddingRight: 10,
  },
  inputIcon: {
    marginRight: 10,
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  passwordInput: {
    flex: 1,
    color: 'white',
    fontSize: 16,
    paddingRight: 10,
  },
  eyeButton: {
    padding: 5,
  },
  loginButton: {
    backgroundColor: '#ff4757',
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 25,
    width: '100%',
    alignItems: 'center',
    marginBottom: 30,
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
  loginButtonDisabled: {
    opacity: 0.7,
  },
  loginButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 10,
  },
  buttonIcon: {
    marginRight: 10,
  },
  separatorContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
    marginBottom: 30,
  },
  separatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#666',
  },
  separatorText: {
    color: '#ccc',
    fontSize: 14,
    marginHorizontal: 15,
  },
  socialButton: {
    backgroundColor: '#2a2a2a',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderRadius: 25,
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  socialButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 12,
  },
  googleIconContainer: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  googleIcon: {
    color: '#4285f4',
    fontSize: 14,
    fontWeight: 'bold',
  },
  facebookIconContainer: {
    backgroundColor: '#1877f2',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneIconContainer: {
    backgroundColor: '#34d399',
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  facebookIcon: {
    color: 'white',
    fontSize: 14,
    fontWeight: 'bold',
  },
  legalContainer: {
    position: 'absolute',
    bottom: 40,
    paddingHorizontal: 20,
  },
  legalText: {
    color: '#999',
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 18,
  },
  linkText: {
    color: '#ccc',
    textDecorationLine: 'underline',
  },
});
