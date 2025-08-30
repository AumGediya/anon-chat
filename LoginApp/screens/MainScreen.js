import React, { useState, useEffect } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  StatusBar,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { CommonActions } from '@react-navigation/native';
import ProfileScreen from './ProfileScreen';
import userStatusTracker from '../services/UserStatusTracker';
import StatusIndicator from '../components/StatusIndicator';


const Tab = createBottomTabNavigator();

// Shared Header Component
function SharedHeader({ title, navigation }) {
  const handleLogout = () => {
    const parentNavigation = navigation.getParent();
    if (parentNavigation) {
      parentNavigation.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    }
  };

  return (
    <View style={styles.header}>
      <View style={styles.headerContent}>
        <Text style={styles.welcomeText}>{title}</Text>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Ionicons name="log-out-outline" size={24} color="#ff4757" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

// Home Tab Component
function HomeTab({ navigation }) {
  const [preferences, setPreferences] = useState({
    ageRange: { min: 18, max: 30 },
    distance: 25,
    interestedIn: 'Everyone'
  });

  const handleAgeRangePress = () => {
    Alert.alert(
      '🎂 Age Range',
      `Current: ${preferences.ageRange.min}-${preferences.ageRange.max} years`,
      [
        { text: '18-25', onPress: () => setPreferences(prev => ({ ...prev, ageRange: { min: 18, max: 25 } })) },
        { text: '26-35', onPress: () => setPreferences(prev => ({ ...prev, ageRange: { min: 26, max: 35 } })) },
        { text: '36-50', onPress: () => setPreferences(prev => ({ ...prev, ageRange: { min: 36, max: 50 } })) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleDistancePress = () => {
    Alert.alert(
      '📍 Distance',
      `Current: ${preferences.distance} km`,
      [
        { text: '5 km', onPress: () => setPreferences(prev => ({ ...prev, distance: 5 })) },
        { text: '15 km', onPress: () => setPreferences(prev => ({ ...prev, distance: 15 })) },
        { text: '25 km', onPress: () => setPreferences(prev => ({ ...prev, distance: 25 })) },
        { text: '50 km', onPress: () => setPreferences(prev => ({ ...prev, distance: 50 })) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  const handleInterestedInPress = () => {
    Alert.alert(
      '💝 Interested In',
      `Current: ${preferences.interestedIn}`,
      [
        { text: 'Men', onPress: () => setPreferences(prev => ({ ...prev, interestedIn: 'Men' })) },
        { text: 'Women', onPress: () => setPreferences(prev => ({ ...prev, interestedIn: 'Women' })) },
        { text: 'Everyone', onPress: () => setPreferences(prev => ({ ...prev, interestedIn: 'Everyone' })) },
        { text: 'Cancel', style: 'cancel' }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <SharedHeader title="Welcome! 👋" navigation={navigation} />

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Message */}
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark-circle" size={80} color="#00d2d3" />
          </View>
          <Text style={styles.successTitle}>Successfully Logged In!</Text>
          <Text style={styles.successSubtitle}>
            You're now connected and ready to explore.
          </Text>
        </View>

        {/* Quick Stats */}
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Connections</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>0</Text>
            <Text style={styles.statLabel}>Messages</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>1</Text>
            <Text style={styles.statLabel}>Days Active</Text>
          </View>
        </View>

        {/* Discovery Preferences */}
        <View style={styles.discoveryContainer}>
          <Text style={styles.sectionTitle}>🎯 Discovery Preferences</Text>
          
          <TouchableOpacity style={styles.preferenceCard} onPress={handleAgeRangePress}>
            <View style={styles.preferenceLeft}>
              <Ionicons name="calendar" size={24} color="#00d2d3" />
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Age Range</Text>
                <Text style={styles.preferenceValue}>{preferences.ageRange.min}-{preferences.ageRange.max} years</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.preferenceCard} onPress={handleDistancePress}>
            <View style={styles.preferenceLeft}>
              <Ionicons name="location" size={24} color="#ff4757" />
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Maximum Distance</Text>
                <Text style={styles.preferenceValue}>{preferences.distance} km</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.preferenceCard} onPress={handleInterestedInPress}>
            <View style={styles.preferenceLeft}>
              <Ionicons name="heart" size={24} color="#ffa502" />
              <View style={styles.preferenceText}>
                <Text style={styles.preferenceTitle}>Interested In</Text>
                <Text style={styles.preferenceValue}>{preferences.interestedIn}</Text>
              </View>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#999" />
          </TouchableOpacity>
        </View>

        {/* Recent Activity */}
        <View style={styles.activityContainer}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <View style={styles.activityItem}>
            <Ionicons name="person-add" size={24} color="#00d2d3" />
            <Text style={styles.activityText}>Welcome to the community!</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

// Discover Tab Component
function DiscoverTab({ navigation, userToken }) {
  const [onlinePeople, setOnlinePeople] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  // Load online people from backend
  useEffect(() => {
    loadOnlinePeople();
  }, [userToken]);



  const loadOnlinePeople = async () => {
    setIsLoading(true);
    try {
      // Use the token passed from navigation or fallback to mock token
      const token = userToken || 'mock-token';
      
      // Get real online users from backend
      const onlineUsers = await ApiService.getOnlineUsers(token);
      
      // Transform backend data to match our UI format
      const transformedUsers = onlineUsers.map(user => ({
        id: user.id,
        name: user.name,
        age: user.age || 25,
        distance: "Nearby", // In a real app, calculate distance
        bio: user.bio || "No bio available",
        interests: user.interests ? user.interests.split(', ') : ["General"],
        isOnline: user.is_online,
        lastSeen: user.last_seen,
        avatar: `https://picsum.photos/100/100?random=${user.id}`
      }));
      
      setOnlinePeople(transformedUsers);
    } catch (error) {
      console.error('Failed to load online users:', error);
      // Show empty state instead of dummy data
      setOnlinePeople([]);
    } finally {
      setIsLoading(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    // Refresh online people from backend and update user activity
    Promise.all([
      loadOnlinePeople(),
      userStatusTracker.updateActivity()
    ]).finally(() => {
      setRefreshing(false);
    });
  };

  const formatLastSeen = (lastSeen) => {
    if (!lastSeen) return 'Unknown';
    
    const now = new Date();
    const lastSeenDate = new Date(lastSeen);
    const diffInMinutes = Math.floor((now - lastSeenDate) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minute${diffInMinutes > 1 ? 's' : ''} ago`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    return `${diffInDays} day${diffInDays > 1 ? 's' : ''} ago`;
  };

  const handlePersonPress = (person) => {
    // Update user activity when they interact
    userStatusTracker.updateActivity();
    
    Alert.alert(
      `👋 ${person.name}`,
      `Would you like to connect with ${person.name}?`,
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Send Message', onPress: () => console.log('Send message to:', person.name) },
        { text: 'View Profile', onPress: () => console.log('View profile of:', person.name) }
      ]
    );
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.container} edges={['top']}>
        <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
        <SharedHeader title="Discover 🧭" navigation={navigation} />
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#ff4757" />
          <Text style={styles.loadingText}>Loading online people...</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <SharedHeader title="Discover 🧭" navigation={navigation} />
      
      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#ff4757"
            colors={["#ff4757"]}
          />
        }
      >
        {/* Online People Count */}
        <View style={styles.onlineCountContainer}>
          <View style={styles.onlineIndicator}>
            <View style={styles.onlineDot} />
            <Text style={styles.onlineCountText}>
              {onlinePeople.length} {onlinePeople.length === 1 ? 'person' : 'people'} online now
            </Text>
          </View>
        </View>

        {/* Online People List */}
        <View style={styles.onlinePeopleList}>
          {onlinePeople.map((person) => (
            <TouchableOpacity
              key={person.id}
              style={styles.personCard}
              onPress={() => handlePersonPress(person)}
              activeOpacity={0.7}
            >
              {/* Avatar and Online Status */}
              <View style={styles.avatarContainer}>
                <Image 
                  source={{ uri: person.avatar }}
                  style={styles.avatar}
                  resizeMode="cover"
                />
                <View style={styles.onlineStatus}>
                  <View style={styles.onlineStatusDot} />
                </View>
              </View>

              {/* Person Info */}
              <View style={styles.personInfo}>
                <View style={styles.personHeader}>
                  <Text style={styles.personName}>{person.name}, {person.age}</Text>
                  <Text style={styles.personDistance}>{person.distance}</Text>
                </View>
                
                <Text style={styles.lastSeenText}>
                  Last seen: {formatLastSeen(person.lastSeen)}
                </Text>
                
                <Text style={styles.personBio} numberOfLines={2}>
                  {person.bio}
                </Text>
                
                {/* Interests */}
                <View style={styles.personInterests}>
                  {person.interests.slice(0, 3).map((interest, index) => (
                    <View key={index} style={styles.interestTag}>
                      <Text style={styles.interestText}>{interest}</Text>
                    </View>
                  ))}
                  {person.interests.length > 3 && (
                    <Text style={styles.moreInterests}>+{person.interests.length - 3} more</Text>
                  )}
                </View>
              </View>

              {/* Action Buttons */}
              <View style={styles.personActions}>
                <TouchableOpacity 
                  style={styles.messageButton}
                  onPress={() => {
                    userStatusTracker.updateActivity();
                    console.log('Message:', person.name);
                  }}
                >
                  <Ionicons name="chatbubble-outline" size={20} color="#00d2d3" />
                </TouchableOpacity>
                
                <TouchableOpacity 
                  style={styles.likeButton}
                  onPress={() => {
                    userStatusTracker.updateActivity();
                    console.log('Like:', person.name);
                  }}
                >
                  <Ionicons name="heart-outline" size={20} color="#ff4757" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Empty State */}
        {onlinePeople.length === 0 && !isLoading && (
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={80} color="#666" />
            <Text style={styles.emptyStateText}>No one online right now</Text>
            <Text style={styles.emptyStateSubtext}>Pull down to refresh and check for new online users!</Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

// Profile Tab Component
function ProfileTab({ navigation }) {
  const handleSettingsNavigation = () => {
    // Use the tab navigation's parent to access the stack navigation
    const parentNavigation = navigation.getParent();
    if (parentNavigation) {
      parentNavigation.navigate('Settings');
    } else {
      console.log('Parent navigation not found');
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <SharedHeader title="Profile 👤" navigation={navigation} />
      
      <View style={styles.tabContainer}>
        <Ionicons name="person-circle" size={80} color="#ff4757" style={styles.tabIcon} />
        <Text style={styles.tabSubtitle}>Your personal space</Text>
        
        <View style={styles.profileContent}>
          <TouchableOpacity style={styles.profileSettingsCard} onPress={() => console.log('Edit Profile pressed')}>
            <Ionicons name="create" size={24} color="#00d2d3" />
            <Text style={styles.profileOption}>Edit Profile</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.profileSettingsCard} onPress={handleSettingsNavigation}>
            <Ionicons name="settings" size={24} color="#747d8c" />
            <Text style={styles.profileOption}>Settings</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

// Friends Tab Component
function FriendsTab({ navigation }) {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a1a" />
      
      {/* Header */}
      <SharedHeader title="Friends 👥" navigation={navigation} />
      
      <View style={styles.tabContainer}>
        <Ionicons name="people" size={80} color="#ffa502" style={styles.tabIcon} />
        <Text style={styles.tabSubtitle}>Your connections</Text>
        
        <View style={styles.friendsContent}>
          <View style={styles.friendsCard}>
            <Ionicons name="person-add" size={24} color="#00d2d3" />
            <Text style={styles.friendsOption}>Friend Requests</Text>
            <Text style={styles.badge}>0</Text>
          </View>
          
          <View style={styles.friendsCard}>
            <Ionicons name="chatbubbles" size={24} color="#ff4757" />
            <Text style={styles.friendsOption}>Messages</Text>
            <Text style={styles.badge}>0</Text>
          </View>
          
          <View style={styles.friendsCard}>
            <Ionicons name="heart" size={24} color="#ffa502" />
            <Text style={styles.friendsOption}>Favorites</Text>
            <Text style={styles.badge}>0</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

export default function MainScreen({ route }) {
  // Get signup data from navigation params
  const signupData = route?.params?.signupData;
  const userToken = route?.params?.userToken;
  
  // Start user status tracking when component mounts
  React.useEffect(() => {
    if (userToken && userToken !== 'mock-token') {
      userStatusTracker.startTracking(userToken);
    }
    
    // Stop tracking when component unmounts
    return () => {
      userStatusTracker.stopTracking();
    };
  }, [userToken]);
  
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#1a1a1a' }} edges={['bottom']}>
      <StatusIndicator />
      <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Discover') {
            iconName = focused ? 'compass' : 'compass-outline';
          } else if (route.name === 'Profile') {
            iconName = focused ? 'person' : 'person-outline';
          } else if (route.name === 'Friends') {
            iconName = focused ? 'people' : 'people-outline';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: '#00d2d3',
        tabBarInactiveTintColor: '#747d8c',
        tabBarStyle: {
          backgroundColor: '#1a1a1a',
          borderTopColor: '#2a2a2a',
          borderTopWidth: 1,
          paddingBottom: 8,
          paddingTop: 8,
          height: 65,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen 
        name="Discover" 
        component={(props) => (
          <DiscoverTab 
            {...props} 
            userToken={userToken}
          />
        )} 
      />
      <Tab.Screen 
        name="Profile" 
        component={(props) => (
          <ProfileScreen 
            {...props} 
            signupData={signupData}
            userToken={userToken}
          />
        )} 
      />
      <Tab.Screen name="Friends" component={FriendsTab} />
    </Tab.Navigator>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    paddingHorizontal: 30,
    paddingVertical: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  logoutButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
  },
  content: {
    flex: 1,
    paddingHorizontal: 30,
    paddingVertical: 20,
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  successIcon: {
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    lineHeight: 22,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 10,
    alignItems: 'center',
    marginHorizontal: 5,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#00d2d3',
    marginBottom: 5,
  },
  statLabel: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  activityContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 15,
  },
  activityItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  activityText: {
    color: 'white',
    fontSize: 16,
    marginLeft: 12,
  },
  // Discovery Preferences Styles
  discoveryContainer: {
    marginBottom: 30,
  },
  preferenceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#2a2a2a',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  preferenceLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  preferenceText: {
    marginLeft: 15,
    flex: 1,
  },
  preferenceTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
    marginBottom: 4,
  },
  preferenceValue: {
    fontSize: 14,
    color: '#00d2d3',
    fontWeight: '500',
  },
  // Tab Container Styles
  tabContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 30,
  },
  tabTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  tabIcon: {
    marginBottom: 10,
  },
  tabSubtitle: {
    fontSize: 16,
    color: '#ccc',
    textAlign: 'center',
    marginBottom: 40,
  },
  // New Discover Page Styles
  discoverMainContainer: {
    flex: 1,
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingHorizontal: 5,
  },
  filterButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#00d2d3',
  },
  filterButtonText: {
    color: '#00d2d3',
    fontSize: 14,
    fontWeight: '500',
    marginLeft: 6,
  },
  profileCounter: {
    backgroundColor: '#2a2a2a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
  },
  profileCounterText: {
    color: '#ccc',
    fontSize: 12,
    fontWeight: '500',
  },
  profileCard: {
    flex: 1,
    backgroundColor: '#2a2a2a',
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#3a3a3a',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  photoSection: {
    height: '60%',
    position: 'relative',
  },
  profilePhoto: {
    width: '100%',
    height: '100%',
  },
  photoPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a1a',
  },
  photoEmoji: {
    fontSize: 60,
    marginBottom: 10,
  },
  photoText: {
    color: '#999',
    fontSize: 16,
  },
  photoIndicators: {
    position: 'absolute',
    top: 15,
    left: 15,
    right: 15,
    flexDirection: 'row',
    gap: 5,
  },
  photoIndicator: {
    flex: 1,
    height: 3,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 2,
  },
  photoIndicatorActive: {
    backgroundColor: 'white',
  },
  profileInfo: {
    padding: 20,
    flex: 1,
  },
  profileHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  profileName: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  profileDistance: {
    fontSize: 14,
    color: '#00d2d3',
    fontWeight: '500',
  },
  profileBio: {
    fontSize: 16,
    color: '#ccc',
    lineHeight: 22,
    marginBottom: 15,
  },
  interestsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  interestTag: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#00d2d3',
  },
  interestText: {
    color: '#00d2d3',
    fontSize: 12,
    fontWeight: '500',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 60,
  },
  passButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#ff4757',
    shadowColor: '#ff4757',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  likeButton: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#00d2d3',
    shadowColor: '#00d2d3',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  emptyDiscoverContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyDiscoverText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 10,
  },
  emptyDiscoverSubtext: {
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
  },
  // Loading styles
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  loadingText: {
    fontSize: 16,
    color: '#999',
    marginTop: 16,
  },
  // Online People List Styles
  onlineCountContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  onlineIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  onlineDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#00d2d3',
    marginRight: 8,
  },
  onlineCountText: {
    fontSize: 14,
    color: '#00d2d3',
    fontWeight: '600',
  },
  onlinePeopleList: {
    paddingHorizontal: 20,
    paddingTop: 10,
  },
  personCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 12,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
  },
  onlineStatus: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#1a1a1a',
    borderRadius: 8,
    padding: 2,
  },
  onlineStatusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#00d2d3',
  },
  personInfo: {
    flex: 1,
  },
  personHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  personName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: 'white',
  },
  personDistance: {
    fontSize: 12,
    color: '#999',
  },
  lastSeenText: {
    fontSize: 11,
    color: '#666',
    marginBottom: 4,
  },
  personBio: {
    fontSize: 14,
    color: '#ccc',
    marginBottom: 8,
    lineHeight: 18,
  },
  personInterests: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  personActions: {
    flexDirection: 'column',
    gap: 8,
  },
  messageButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  likeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#1a1a1a',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingTop: 60,
  },
  emptyStateText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginTop: 20,
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  // Old Discover Tab Styles (keeping for backwards compatibility)
  discoverContent: {
    width: '100%',
  },
  discoverCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 16,
    padding: 25,
    marginBottom: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: 'white',
    marginTop: 15,
    marginBottom: 8,
  },
  cardSubtitle: {
    fontSize: 14,
    color: '#999',
    textAlign: 'center',
  },
  // Profile Tab Styles
  profileContent: {
    width: '100%',
  },
  profileSettingsCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  profileOption: {
    fontSize: 16,
    color: 'white',
    marginLeft: 15,
    fontWeight: '500',
  },
  // Friends Tab Styles
  friendsContent: {
    width: '100%',
  },
  friendsCard: {
    backgroundColor: '#2a2a2a',
    borderRadius: 12,
    paddingVertical: 20,
    paddingHorizontal: 20,
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#3a3a3a',
  },
  friendsOption: {
    fontSize: 16,
    color: 'white',
    marginLeft: 15,
    fontWeight: '500',
    flex: 1,
  },
  badge: {
    backgroundColor: '#ff4757',
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 10,
    minWidth: 20,
    textAlign: 'center',
  },
});
