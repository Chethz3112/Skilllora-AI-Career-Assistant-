import os
from pydantic_settings import BaseSettings
from dotenv import load_dotenv

# Load env file if it exists
load_dotenv()

class Settings(BaseSettings):
    PROJECT_NAME: str = "Skillora AI Backend"
    API_V1_STR: str = "/api/v1"
    
    # AI Keys
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    
    # Adzuna API Details
    ADZUNA_APP_ID: str = os.getenv("ADZUNA_APP_ID", "")
    ADZUNA_APP_KEY: str = os.getenv("ADZUNA_APP_KEY", "")
    
    # Firebase project id for auth verification
    FIREBASE_PROJECT_ID: str = os.getenv("FIREBASE_PROJECT_ID", "")
    
    # Server configuration
    HOST: str = "127.0.0.1"
    PORT: int = 8000
    
    class Config:
        case_sensitive = True

settings = Settings()
