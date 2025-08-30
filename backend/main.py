from fastapi import FastAPI, Depends, HTTPException, status
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from datetime import timedelta
from typing import List
import uvicorn

from database import engine, get_db
from models import Base
from schemas import UserCreate, UserResponse, UserLogin, Token, UserProfileUpdate, OnlineStatusUpdate
from crud import create_user, authenticate_user, get_user_by_mobile, update_user_profile, update_online_status, get_online_users
from auth import create_access_token, verify_token
from config import settings

# Create database tables
Base.metadata.create_all(bind=engine)

# Create FastAPI app
app = FastAPI(
    title="LoginApp API",
    description="Backend API for LoginApp with user authentication",
    version="1.0.0"
)

# Add CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to LoginApp API",
        "version": "1.0.0",
        "docs": "/docs"
    }

@app.post("/signup", response_model=UserResponse, status_code=status.HTTP_201_CREATED)
async def signup(user: UserCreate, db: Session = Depends(get_db)):
    """
    Create a new user account
    
    - **name**: Full name of the user
    - **mobile**: Mobile number (must be unique)
    - **password**: Password (minimum 6 characters)
    - **confirm_password**: Password confirmation
    """
    try:
        db_user = create_user(db=db, user=user)
        return db_user
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail="An error occurred while creating the user"
        )

@app.post("/login", response_model=Token)
async def login(user_credentials: UserLogin, db: Session = Depends(get_db)):
    """
    Authenticate user and return access token
    
    - **mobile**: Mobile number
    - **password**: Password
    """
    user = authenticate_user(db, user_credentials.mobile, user_credentials.password)
    if not user:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect mobile number or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    access_token_expires = timedelta(minutes=settings.access_token_expire_minutes)
    access_token = create_access_token(
        data={"sub": user.mobile}, expires_delta=access_token_expires
    )
    
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me", response_model=UserResponse)
async def get_current_user(
    token: str = Depends(verify_token),
    db: Session = Depends(get_db)
):
    """
    Get current user information
    
    Requires authentication token
    """
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = get_user_by_mobile(db, mobile=token)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    return user

@app.put("/users/me/profile", response_model=UserResponse)
async def update_user_profile(
    profile_data: UserProfileUpdate,
    token: str = Depends(verify_token),
    db: Session = Depends(get_db)
):
    """
    Update current user profile
    
    Requires authentication token
    """
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = get_user_by_mobile(db, mobile=token)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    # Convert Pydantic model to dict, excluding None values
    update_data = {k: v for k, v in profile_data.dict().items() if v is not None}
    
    if not update_data:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="No valid data provided for update"
        )
    
    updated_user = crud.update_user_profile(db, user.id, update_data)
    return updated_user

@app.put("/users/me/online-status", response_model=UserResponse)
async def update_user_online_status(
    status_data: OnlineStatusUpdate,
    token: str = Depends(verify_token),
    db: Session = Depends(get_db)
):
    """
    Update current user online status
    
    Requires authentication token
    """
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = get_user_by_mobile(db, mobile=token)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    updated_user = update_online_status(db, user.id, status_data.is_online)
    return updated_user

@app.get("/users/online", response_model=List[UserResponse])
async def get_online_users_list(
    limit: int = 50,
    token: str = Depends(verify_token),
    db: Session = Depends(get_db)
):
    """
    Get list of online users
    
    Requires authentication token
    """
    if not token:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    user = get_user_by_mobile(db, mobile=token)
    if user is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="User not found",
            headers={"WWW-Authenticate": "Bearer"},
        )
    
    online_users = get_online_users(db, limit=limit)
    return online_users

@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "healthy", "timestamp": "2024-01-01T00:00:00Z"}

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host=settings.host,
        port=settings.port,
        reload=settings.debug
    )
