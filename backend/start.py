#!/usr/bin/env python3
"""
Quick start script for LoginApp Backend
"""

import os
import subprocess
import sys
from pathlib import Path

def check_python_version():
    """Check if Python version is compatible"""
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    print(f"✅ Python {sys.version_info.major}.{sys.version_info.minor} detected")

def install_dependencies():
    """Install required dependencies"""
    print("📦 Installing dependencies...")
    try:
        subprocess.check_call([sys.executable, "-m", "pip", "install", "-r", "requirements.txt"])
        print("✅ Dependencies installed successfully")
    except subprocess.CalledProcessError:
        print("❌ Failed to install dependencies")
        sys.exit(1)

def setup_environment():
    """Setup environment file if it doesn't exist"""
    env_file = Path(".env")
    env_example = Path("env.example")
    
    if not env_file.exists() and env_example.exists():
        print("🔧 Setting up environment file...")
        try:
            with open(env_example, 'r') as f:
                content = f.read()
            
            # Generate a random secret key
            import secrets
            secret_key = secrets.token_urlsafe(32)
            content = content.replace("your-secret-key-here-make-it-long-and-random", secret_key)
            
            with open(env_file, 'w') as f:
                f.write(content)
            
            print("✅ Environment file created with generated secret key")
        except Exception as e:
            print(f"❌ Failed to create environment file: {e}")
            sys.exit(1)
    elif env_file.exists():
        print("✅ Environment file already exists")

def start_server():
    """Start the FastAPI server"""
    print("🚀 Starting FastAPI server...")
    print("📖 API Documentation will be available at: http://localhost:8000/docs")
    print("🔗 Health check: http://localhost:8000/health")
    print("⏹️  Press Ctrl+C to stop the server")
    print("-" * 50)
    
    try:
        subprocess.run([sys.executable, "main.py"])
    except KeyboardInterrupt:
        print("\n👋 Server stopped")
    except Exception as e:
        print(f"❌ Failed to start server: {e}")
        sys.exit(1)

def main():
    """Main function"""
    print("🎯 LoginApp Backend Setup")
    print("=" * 30)
    
    # Check Python version
    check_python_version()
    
    # Install dependencies
    install_dependencies()
    
    # Setup environment
    setup_environment()
    
    # Start server
    start_server()

if __name__ == "__main__":
    main()
