#!/usr/bin/env python3
"""
Migration script to add profile fields to existing users table
Run this script after updating the models to add new profile fields
"""

import sqlite3
import os
from pathlib import Path

def migrate_database():
    """Add profile fields to existing users table"""
    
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
        
        # Check if profile fields already exist
        cursor.execute("PRAGMA table_info(users)")
        columns = [column[1] for column in cursor.fetchall()]
        
        new_fields = ['email', 'bio', 'age', 'location', 'interests']
        fields_to_add = [field for field in new_fields if field not in columns]
        
        if not fields_to_add:
            print("✅ All profile fields already exist in the database.")
            return True
        
        print(f"📝 Adding profile fields: {', '.join(fields_to_add)}")
        
        # Add new fields one by one
        for field in fields_to_add:
            if field == 'age':
                # Age is an integer
                cursor.execute(f"ALTER TABLE users ADD COLUMN {field} INTEGER")
            else:
                # Other fields are strings
                cursor.execute(f"ALTER TABLE users ADD COLUMN {field} TEXT")
            print(f"  ✅ Added field: {field}")
        
        # Commit changes
        conn.commit()
        
        print("✅ Database migration completed successfully!")
        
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

def verify_migration():
    """Verify that the migration was successful"""
    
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
        
        required_fields = ['id', 'name', 'mobile', 'hashed_password', 'email', 'bio', 'age', 'location', 'interests', 'is_active', 'created_at', 'updated_at']
        
        missing_fields = [field for field in required_fields if field not in columns]
        
        if missing_fields:
            print(f"❌ Missing fields: {', '.join(missing_fields)}")
            return False
        
        print("✅ All required fields are present in the database.")
        
        # Show sample data
        cursor.execute("SELECT id, name, mobile, email, bio, age, location, interests FROM users LIMIT 3")
        users = cursor.fetchall()
        
        if users:
            print("\n👥 Sample user data:")
            for user in users:
                print(f"  ID: {user[0]}, Name: {user[1]}, Mobile: {user[2]}")
                print(f"    Email: {user[3] or 'Not set'}")
                print(f"    Bio: {user[4] or 'Not set'}")
                print(f"    Age: {user[5] or 'Not set'}")
                print(f"    Location: {user[6] or 'Not set'}")
                print(f"    Interests: {user[7] or 'Not set'}")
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

if __name__ == "__main__":
    print("🚀 Starting database migration for profile fields...")
    print("=" * 50)
    
    # Run migration
    success = migrate_database()
    
    if success:
        print("\n🔍 Verifying migration...")
        verify_migration()
    
    print("\n" + "=" * 50)
    if success:
        print("🎉 Migration completed successfully!")
        print("\n📝 Next steps:")
        print("1. Restart your backend server")
        print("2. Test the profile update functionality")
        print("3. Users can now update their profile information")
    else:
        print("❌ Migration failed. Please check the error messages above.")
