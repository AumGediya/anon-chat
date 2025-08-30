#!/usr/bin/env python3
"""
Test script for LoginApp Backend API
"""

import requests
import json
import time

BASE_URL = "http://localhost:8000"

def test_health():
    """Test health endpoint"""
    print("🏥 Testing health endpoint...")
    try:
        response = requests.get(f"{BASE_URL}/health")
        if response.status_code == 200:
            print("✅ Health check passed")
            return True
        else:
            print(f"❌ Health check failed: {response.status_code}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to server. Make sure the server is running.")
        return False

def test_signup():
    """Test signup endpoint"""
    print("\n📝 Testing signup endpoint...")
    
    # Test data
    user_data = {
        "name": "Test User",
        "mobile": "1234567890",
        "password": "testpass123",
        "confirm_password": "testpass123"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/signup",
            json=user_data,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 201:
            print("✅ Signup successful")
            user_info = response.json()
            print(f"   User ID: {user_info['id']}")
            print(f"   Name: {user_info['name']}")
            print(f"   Mobile: {user_info['mobile']}")
            return True
        else:
            print(f"❌ Signup failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Signup error: {e}")
        return False

def test_login():
    """Test login endpoint"""
    print("\n🔐 Testing login endpoint...")
    
    login_data = {
        "mobile": "1234567890",
        "password": "testpass123"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/login",
            json=login_data,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 200:
            print("✅ Login successful")
            token_info = response.json()
            print(f"   Token type: {token_info['token_type']}")
            print(f"   Access token: {token_info['access_token'][:50]}...")
            return token_info['access_token']
        else:
            print(f"❌ Login failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return None
    except Exception as e:
        print(f"❌ Login error: {e}")
        return None

def test_user_info(token):
    """Test user info endpoint"""
    print("\n👤 Testing user info endpoint...")
    
    try:
        response = requests.get(
            f"{BASE_URL}/users/me",
            headers={"Authorization": f"Bearer {token}"}
        )
        
        if response.status_code == 200:
            print("✅ User info retrieved successfully")
            user_info = response.json()
            print(f"   Name: {user_info['name']}")
            print(f"   Mobile: {user_info['mobile']}")
            print(f"   Active: {user_info['is_active']}")
            return True
        else:
            print(f"❌ User info failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"❌ User info error: {e}")
        return False

def test_duplicate_signup():
    """Test duplicate signup (should fail)"""
    print("\n🔄 Testing duplicate signup...")
    
    user_data = {
        "name": "Another User",
        "mobile": "1234567890",  # Same mobile number
        "password": "testpass123",
        "confirm_password": "testpass123"
    }
    
    try:
        response = requests.post(
            f"{BASE_URL}/signup",
            json=user_data,
            headers={"Content-Type": "application/json"}
        )
        
        if response.status_code == 400:
            print("✅ Duplicate signup correctly rejected")
            return True
        else:
            print(f"❌ Duplicate signup should have failed: {response.status_code}")
            return False
    except Exception as e:
        print(f"❌ Duplicate signup error: {e}")
        return False

def main():
    """Main test function"""
    print("🧪 LoginApp Backend API Test")
    print("=" * 40)
    
    # Wait a moment for server to be ready
    print("⏳ Waiting for server to be ready...")
    time.sleep(2)
    
    # Test health endpoint
    if not test_health():
        print("\n❌ Server is not running. Please start the server first.")
        return
    
    # Test signup
    if not test_signup():
        print("\n❌ Signup test failed")
        return
    
    # Test login
    token = test_login()
    if not token:
        print("\n❌ Login test failed")
        return
    
    # Test user info
    if not test_user_info(token):
        print("\n❌ User info test failed")
        return
    
    # Test duplicate signup
    if not test_duplicate_signup():
        print("\n❌ Duplicate signup test failed")
        return
    
    print("\n🎉 All tests passed! API is working correctly.")
    print("\n📖 You can now:")
    print("   - View API docs at: http://localhost:8000/docs")
    print("   - Test endpoints manually")
    print("   - Integrate with your React Native app")

if __name__ == "__main__":
    main()
