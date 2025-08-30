from sqlalchemy.orm import Session
from sqlalchemy.exc import IntegrityError
from sqlalchemy import func
from models import User
from schemas import UserCreate
from auth import get_password_hash, verify_password
from fastapi import HTTPException, status

def get_user_by_mobile(db: Session, mobile: str):
    """Get user by mobile number"""
    return db.query(User).filter(User.mobile == mobile).first()

def get_user_by_id(db: Session, user_id: int):
    """Get user by ID"""
    return db.query(User).filter(User.id == user_id).first()

def create_user(db: Session, user: UserCreate):
    """Create a new user"""
    # Check if user already exists
    existing_user = get_user_by_mobile(db, user.mobile)
    if existing_user:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Mobile number already registered"
        )
    
    # Hash the password
    hashed_password = get_password_hash(user.password)
    
    # Create user object
    db_user = User(
        name=user.name,
        mobile=user.mobile,
        hashed_password=hashed_password,
        email=user.email,
        bio=user.bio,
        age=user.age,
        location=user.location,
        interests=user.interests
    )
    
    try:
        db.add(db_user)
        db.commit()
        db.refresh(db_user)
        return db_user
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Mobile number already registered"
        )

def authenticate_user(db: Session, mobile: str, password: str):
    """Authenticate user with mobile and password"""
    user = get_user_by_mobile(db, mobile)
    if not user:
        return False
    if not verify_password(password, user.hashed_password):
        return False
    return user

def get_users(db: Session, skip: int = 0, limit: int = 100):
    """Get all users with pagination"""
    return db.query(User).offset(skip).limit(limit).all()

def update_user_profile(db: Session, user_id: int, profile_data: dict):
    """Update user profile information"""
    user = get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    # Update only the fields that are provided
    for field, value in profile_data.items():
        if value is not None and hasattr(user, field):
            setattr(user, field, value)
    
    try:
        db.commit()
        db.refresh(user)
        return user
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to update profile"
        )

def update_online_status(db: Session, user_id: int, is_online: bool):
    """Update user online status"""
    user = get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="User not found"
        )
    
    user.is_online = is_online
    user.last_seen = func.now()
    
    try:
        db.commit()
        db.refresh(user)
        return user
    except IntegrityError:
        db.rollback()
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Failed to update online status"
        )

def get_online_users(db: Session, limit: int = 50):
    """Get all online users"""
    return db.query(User).filter(User.is_online == True).limit(limit).all()
