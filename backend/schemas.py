from pydantic import BaseModel, validator
from typing import Optional
from datetime import datetime
import re

class UserBase(BaseModel):
    name: str
    mobile: str
    email: Optional[str] = None
    bio: Optional[str] = None
    age: Optional[int] = None
    location: Optional[str] = None
    interests: Optional[str] = None
    is_online: Optional[bool] = False
    last_seen: Optional[datetime] = None
    
    @validator('name')
    def validate_name(cls, v):
        if not v.strip():
            raise ValueError('Name cannot be empty')
        if len(v.strip()) < 2:
            raise ValueError('Name must be at least 2 characters long')
        return v.strip()
    
    @validator('mobile')
    def validate_mobile(cls, v):
        # Remove any non-digit characters
        mobile_clean = re.sub(r'\D', '', v)
        if len(mobile_clean) < 10:
            raise ValueError('Mobile number must be at least 10 digits')
        if len(mobile_clean) > 15:
            raise ValueError('Mobile number cannot be more than 15 digits')
        return mobile_clean
    
    @validator('email')
    def validate_email(cls, v):
        if v is not None and v.strip():
            import re
            email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
            if not re.match(email_pattern, v):
                raise ValueError('Invalid email format')
        return v.strip() if v else None
    
    @validator('age')
    def validate_age(cls, v):
        if v is not None:
            if v < 13 or v > 120:
                raise ValueError('Age must be between 13 and 120')
        return v

class OnlineStatusUpdate(BaseModel):
    is_online: bool

class UserCreate(UserBase):
    password: str
    confirm_password: str
    
    @validator('password')
    def validate_password(cls, v):
        if len(v) < 6:
            raise ValueError('Password must be at least 6 characters long')
        return v
    
    @validator('confirm_password')
    def validate_confirm_password(cls, v, values):
        if 'password' in values and v != values['password']:
            raise ValueError('Passwords do not match')
        return v

class UserResponse(UserBase):
    id: int
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str

class TokenData(BaseModel):
    mobile: Optional[str] = None

class UserLogin(BaseModel):
    mobile: str
    password: str

class UserProfileUpdate(BaseModel):
    name: Optional[str] = None
    email: Optional[str] = None
    bio: Optional[str] = None
    age: Optional[int] = None
    location: Optional[str] = None
    interests: Optional[str] = None
    is_online: Optional[bool] = None
    
    @validator('name')
    def validate_name(cls, v):
        if v is not None:
            if not v.strip():
                raise ValueError('Name cannot be empty')
            if len(v.strip()) < 2:
                raise ValueError('Name must be at least 2 characters long')
            return v.strip()
        return v
    
    @validator('email')
    def validate_email(cls, v):
        if v is not None and v.strip():
            import re
            email_pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
            if not re.match(email_pattern, v):
                raise ValueError('Invalid email format')
        return v.strip() if v else None
    
    @validator('age')
    def validate_age(cls, v):
        if v is not None:
            if v < 13 or v > 120:
                raise ValueError('Age must be between 13 and 120')
        return v
