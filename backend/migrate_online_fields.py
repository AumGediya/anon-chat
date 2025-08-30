#!/usr/bin/env python3
"""
Migration script to add online status fields to existing users table
Run this script after updating the models to add online tracking
"""

import sqlite3
import os
from pathlib import Path
from datetime import datetime

def migrate_online_fields():
    """Add online status fields to existing users table"""
    
    # Database file path
    db_path = Path("loginapp.db")
    
    if not db_path.exists():
        print("❌ Database file not found. Please run the backend first to create the database.")
        return False
    
    try:
        # Connect to database
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        print("🔍 Checking current database schema...")
        
        # Check if online fields already exist
        cursor.execute("PRAGMA table_info(users)")
        columns = [column[1] for column in cursor.fetchall()]
        
        new_fields = ['is_online', 'last_seen']
        fields_to_add = [field for field in new_fields if field not in columns]
        
        if not fields_to_add:
            print("✅ All online fields already exist in the database.")
            return True
        
        print(f"📝 Adding online fields: {', '.join(fields_to_add)}")
        
        # Add new fields one by one
        for field in fields_to_add:
            if field == 'is_online':
                # is_online is a boolean
                cursor.execute(f"ALTER TABLE users ADD COLUMN {field} BOOLEAN DEFAULT 0")
            elif field == 'last_seen':
                # last_seen is a datetime - SQLite doesn't support CURRENT_TIMESTAMP in ALTER TABLE
                cursor.execute(f"ALTER TABLE users ADD COLUMN {field} DATETIME")
                # Update existing rows with current timestamp
                cursor.execute(f"UPDATE users SET {field} = datetime('now') WHERE {field} IS NULL")
            print(f"  ✅ Added field: {field}")
        
        # Commit changes
        conn.commit()
        
        print("✅ Online fields migration completed successfully!")
        
        # Show updated schema
        cursor.execute("PRAGMA table_info(users)")
        columns = cursor.fetchall()
        print("\n📋 Updated table schema:")
        for column in columns:
            print(f"  - {column[1]} ({column[2]})")
        
        return True
        
    except sqlite3.Error as e:
        print(f"❌ Database error: {e}")
        return False
    except Exception as e:
        print(f"❌ Migration error: {e}")
        return False
    finally:
        if conn:
            conn.close()

def verify_online_migration():
    """Verify that the online migration was successful"""
    
    db_path = Path("loginapp.db")
    
    if not db_path.exists():
        print("❌ Database file not found.")
        return False
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # Check if all required fields exist
        cursor.execute("PRAGMA table_info(users)")
        columns = [column[1] for column in cursor.fetchall()]
        
        required_fields = ['id', 'name', 'mobile', 'hashed_password', 'email', 'bio', 'age', 'location', 'interests', 'is_online', 'last_seen', 'is_active', 'created_at', 'updated_at']
        
        missing_fields = [field for field in required_fields if field not in columns]
        
        if missing_fields:
            print(f"❌ Missing fields: {', '.join(missing_fields)}")
            return False
        
        print("✅ All required online fields are present in the database.")
        
        # Show sample data with online status
        cursor.execute("SELECT id, name, mobile, is_online, last_seen FROM users LIMIT 3")
        users = cursor.fetchall()
        
        if users:
            print("\n👥 Sample user data with online status:")
            for user in users:
                print(f"  ID: {user[0]}, Name: {user[1]}, Mobile: {user[2]}")
                print(f"    Online: {user[3]}, Last Seen: {user[4]}")
                print()
        else:
            print("\n📝 No users found in database.")
        
        return True
        
    except sqlite3.Error as e:
        print(f"❌ Database error: {e}")
        return False
    finally:
        if conn:
            conn.close()

def set_sample_online_users():
    """Set some sample users as online for testing"""
    
    db_path = Path("loginapp.db")
    
    if not db_path.exists():
        print("❌ Database file not found.")
        return False
    
    try:
        conn = sqlite3.connect(db_path)
        cursor = conn.cursor()
        
        # Set first 2 users as online
        cursor.execute("""
            UPDATE users 
            SET is_online = 1, last_seen = CURRENT_TIMESTAMP 
            WHERE id IN (1, 2)
        """)
        
        conn.commit()
        
        print("✅ Set sample users as online for testing.")
        
        # Show online users
        cursor.execute("SELECT id, name, mobile, is_online, last_seen FROM users WHERE is_online = 1")
        online_users = cursor.fetchall()
        
        if online_users:
            print("\n🟢 Online users:")
            for user in online_users:
                print(f"  - {user[1]} (ID: {user[0]}) - Last seen: {user[4]}")
        else:
            print("\n📝 No online users found.")
        
        return True
        
    except sqlite3.Error as e:
        print(f"❌ Database error: {e}")
        return False
    finally:
        if conn:
            conn.close()

if __name__ == "__main__":
    print("🚀 Starting online fields migration...")
    print("=" * 50)
    
    # Run migration
    success = migrate_online_fields()
    
    if success:
        print("\n🔍 Verifying migration...")
        verify_online_migration()
        
        print("\n🎭 Setting sample online users...")
        set_sample_online_users()
    
    print("\n" + "=" * 50)
    if success:
        print("🎉 Online fields migration completed successfully!")
        print("\n📝 Next steps:")
        print("1. Restart your backend server")
        print("2. Test the online status functionality")
        print("3. Users can now be tracked as online/offline")
        print("4. The Discover tab will show real online users")
    else:
        print("❌ Migration failed. Please check the error messages above.")
