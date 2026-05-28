import os
import json
import logging
from fastapi import APIRouter, HTTPException, Header, Depends
from pydantic import BaseModel
from app.core.config import settings

logger = logging.getLogger("skillora-ai.auth")

router = APIRouter()

# Local history database path
DB_PATH = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(__file__))), "history_db.json")

def load_db():
    if not os.path.exists(DB_PATH):
        # Initialize empty database
        with open(DB_PATH, "w") as f:
            json.dump({"reports": {}, "history": {}}, f)
        return {"reports": {}, "history": {}}
    try:
        with open(DB_PATH, "r") as f:
            return json.load(f)
    except Exception:
        return {"reports": {}, "history": {}}

def save_db(data):
    try:
        with open(DB_PATH, "w") as f:
            json.dump(data, f, indent=2)
    except Exception as e:
        logger.error(f"Failed to save local database: {str(e)}")

class ReportPayload(BaseModel):
    uid: str
    report_type: str  # e.g., 'resume', 'roadmap', 'interview', 'github'
    title: str
    content: dict

# Dependency to check authorization token
async def get_current_user_uid(authorization: str = Header(None)):
    """
    Validates Firebase Auth ID Token.
    If FIREBASE_PROJECT_ID is provided, verifies token via firebase-admin.
    Otherwise, handles it gracefully by extracting standard credentials.
    """
    if not authorization or not authorization.startswith("Bearer "):
        # For open development sandbox, allow a mock fallback header
        return "guest_user_123"
        
    token = authorization.split(" ")[1]
    
    # Optional firebase-admin verification
    if settings.FIREBASE_PROJECT_ID:
        try:
            import firebase_admin
            from firebase_admin import auth
            
            # Initialize firebase app if not already initialized
            try:
                firebase_admin.get_app()
            except ValueError:
                firebase_admin.initialize_app()
                
            decoded_token = auth.verify_id_token(token)
            return decoded_token.get("uid")
        except Exception as e:
            logger.error(f"Firebase token verification failed: {str(e)}")
            raise HTTPException(status_code=401, detail="Invalid Firebase Token.")
            
    # Simple sandbox token decoder
    if token.startswith("mock_token_"):
        return token.replace("mock_token_", "")
        
    return "guest_user_123"

@router.get("/verify")
async def verify_token(uid: str = Depends(get_current_user_uid)):
    """
    Verifies user token credentials.
    """
    return {"status": "authorized", "uid": uid}

@router.post("/save-report")
async def save_report(payload: ReportPayload, uid: str = Depends(get_current_user_uid)):
    """
    Saves a generated analysis or roadmap report under the user's history profile.
    """
    db = load_db()
    
    # Ensure user has a reports node
    if payload.uid not in db["reports"]:
        db["reports"][payload.uid] = []
        
    import time
    report_entry = {
        "id": f"rep_{int(time.time())}",
        "report_type": payload.report_type,
        "title": payload.title,
        "content": payload.content,
        "timestamp": int(time.time())
    }
    
    db["reports"][payload.uid].append(report_entry)
    save_db(db)
    
    return {"success": True, "report": report_entry}

@router.get("/get-reports/{uid}")
async def get_reports(uid: str, current_uid: str = Depends(get_current_user_uid)):
    """
    Fetches all saved history reports for a specific user.
    """
    db = load_db()
    user_reports = db["reports"].get(uid, [])
    return {"success": True, "reports": user_reports}
