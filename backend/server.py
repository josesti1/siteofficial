from fastapi import FastAPI, APIRouter, HTTPException, File, UploadFile, Form, Depends
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import bcrypt
import jwt
from passlib.context import CryptContext
from bson import ObjectId
import shutil

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app without a prefix
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Security
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")
security = HTTPBearer()
SECRET_KEY = "moto_trilha_secret_key_2024"
ALGORITHM = "HS256"

# Models
class Admin(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: str
    password_hash: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class AdminLogin(BaseModel):
    email: str
    password: str

class Event(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    title: str
    description: str
    date: str
    location: str
    price: float
    prefix: str = "250"
    status: str = "published"  # published, draft
    flyer_url: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class EventCreate(BaseModel):
    title: str
    description: str
    date: str
    location: str
    price: float
    prefix: str = "250"
    status: str = "published"
    flyer_url: Optional[str] = None

class Registration(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    event_id: str
    registration_number: str
    full_name: str
    document: str
    shirt_size: str
    motorcycle_model: str
    city: str
    group: str
    payment_status: str = "not_paid"  # not_paid, paid
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class RegistrationCreate(BaseModel):
    event_id: str
    full_name: str
    document: str
    shirt_size: str
    motorcycle_model: str
    city: str
    group: str

class RegistrationUpdate(BaseModel):
    full_name: Optional[str] = None
    shirt_size: Optional[str] = None
    motorcycle_model: Optional[str] = None
    city: Optional[str] = None
    group: Optional[str] = None

class PaymentConfig(BaseModel):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    titular: str
    ci: str
    entidad: str
    numero_conta: str
    moneda: str
    alias: str
    pix: str
    whatsapp: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

# Helper functions
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

def create_access_token(data: dict):
    to_encode = data.copy()
    encoded_jwt = jwt.encode(to_encode, SECRET_KEY, algorithm=ALGORITHM)
    return encoded_jwt

async def get_current_admin(credentials: HTTPAuthorizationCredentials = Depends(security)):
    try:
        payload = jwt.decode(credentials.credentials, SECRET_KEY, algorithms=[ALGORITHM])
        email: str = payload.get("sub")
        if email is None:
            raise HTTPException(status_code=401, detail="Invalid authentication")
        admin = await db.admins.find_one({"email": email})
        if admin is None:
            raise HTTPException(status_code=401, detail="Admin not found")
        return admin
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid authentication")

async def get_next_registration_value(event_id: str, base_price: float) -> str:
    # Find the highest registration number for this event
    registrations = await db.registrations.find({"event_id": event_id}).to_list(length=None)
    
    # Convert base price to integer (remove decimals) for the prefix
    base_value = int(base_price / 1000)  # 250000 -> 250
    
    if not registrations:
        # First registration: prefix.001
        return f"{base_value}.001"
    
    # Extract numbers and find the highest sequential number
    numbers = []
    for reg in registrations:
        try:
            # Split the registration number (e.g., "250.002" -> ["250", "002"])
            parts = reg["registration_number"].split(".")
            if len(parts) == 2 and parts[0] == str(base_value):
                numbers.append(int(parts[1]))
        except:
            continue
    
    if not numbers:
        return f"{base_value}.001"
    
    # Next sequential number
    next_number = max(numbers) + 1
    
    return f"{base_value}.{next_number:03d}"

async def generate_registration_number(event_id: str, base_price: float) -> str:
    # Find the highest registration number for this event
    registrations = await db.registrations.find({"event_id": event_id}).to_list(length=None)
    
    # Convert base price to integer (remove decimals) for the prefix  
    base_value = int(base_price / 1000)  # 250000 -> 250
    
    if not registrations:
        # First registration: prefix.001
        return f"{base_value}.001"
    
    # Extract numbers and find the highest sequential number
    numbers = []
    for reg in registrations:
        try:
            # Split the registration number (e.g., "250.002" -> ["250", "002"])
            parts = reg["registration_number"].split(".")
            if len(parts) == 2 and parts[0] == str(base_value):
                numbers.append(int(parts[1]))
        except:
            continue
    
    if not numbers:
        return f"{base_value}.001"
    
    # Next sequential number
    next_number = max(numbers) + 1
    
    return f"{base_value}.{next_number:03d}"

# Initialize admin user and payment config
async def init_admin():
    existing_admin = await db.admins.find_one({"email": "jose85.sti57@gmail.com"})
    if not existing_admin:
        admin_data = {
            "id": str(uuid.uuid4()),
            "email": "jose85.sti57@gmail.com",
            "password_hash": get_password_hash("Trator2020"),
            "created_at": datetime.now(timezone.utc)
        }
        await db.admins.insert_one(admin_data)

async def init_payment_config():
    existing_config = await db.payment_config.find_one()
    if not existing_config:
        config_data = {
            "id": str(uuid.uuid4()),
            "titular": "Jose Luis Floss Dresch",
            "ci": "5206830",
            "entidad": "Ueno Bank",
            "numero_conta": "619675630",
            "moneda": "GS",
            "alias": "+595983837045",
            "pix": "67 992146071",
            "whatsapp": "+595983837045",
            "created_at": datetime.now(timezone.utc)
        }
        await db.payment_config.insert_one(config_data)

# API Routes

# Public Routes
@api_router.get("/")
async def root():
    return {"message": "Moto Trilha Barro Preto API"}

@api_router.get("/events", response_model=List[Event])
async def get_events():
    events = await db.events.find({"status": "published"}).to_list(length=None)
    return [Event(**event) for event in events]

@api_router.get("/events/{event_id}", response_model=Event)
async def get_event(event_id: str):
    event = await db.events.find_one({"id": event_id})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    return Event(**event)

@api_router.get("/events/{event_id}/next-value")
async def get_next_registration_value_for_event(event_id: str):
    event = await db.events.find_one({"id": event_id})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    next_value = await get_next_registration_value(event_id, event["price"])
    return {"next_value": next_value}

@api_router.post("/registrations", response_model=Registration)
async def create_registration(registration: RegistrationCreate):
    # Check if event exists
    event = await db.events.find_one({"id": registration.event_id})
    if not event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if document already registered for this event
    existing = await db.registrations.find_one({
        "event_id": registration.event_id,
        "document": registration.document
    })
    if existing:
        raise HTTPException(status_code=400, detail="Document already registered for this event")
    
    # Generate registration number
    reg_number = await generate_registration_number(registration.event_id, event["price"])
    
    # Create registration
    reg_data = registration.dict()
    reg_data["id"] = str(uuid.uuid4())
    reg_data["registration_number"] = reg_number
    reg_data["payment_status"] = "not_paid"
    reg_data["created_at"] = datetime.now(timezone.utc)
    
    await db.registrations.insert_one(reg_data)
    return Registration(**reg_data)

@api_router.get("/registrations/lookup/{document}")
async def lookup_registration(document: str, event_id: str):
    registration = await db.registrations.find_one({
        "document": document,
        "event_id": event_id
    })
    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    # Get event info
    event = await db.events.find_one({"id": event_id})
    
    return {
        "registration": Registration(**registration),
        "event": Event(**event) if event else None
    }

@api_router.put("/registrations/{document}/{event_id}")
async def update_registration(document: str, event_id: str, update_data: RegistrationUpdate):
    registration = await db.registrations.find_one({
        "document": document,
        "event_id": event_id
    })
    if not registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    update_dict = {k: v for k, v in update_data.dict().items() if v is not None}
    if update_dict:
        await db.registrations.update_one(
            {"document": document, "event_id": event_id},
            {"$set": update_dict}
        )
    
    updated_registration = await db.registrations.find_one({
        "document": document,
        "event_id": event_id
    })
    return Registration(**updated_registration)

@api_router.get("/registrations/public/{event_id}")
async def get_public_registrations(event_id: str):
    registrations = await db.registrations.find({"event_id": event_id}).to_list(length=None)
    return [
        {
            "full_name": reg["full_name"],
            "city": reg["city"],
            "group": reg["group"],
            "created_at": reg["created_at"].strftime("%d/%m/%Y"),
            "payment_status": reg["payment_status"]
        }
        for reg in registrations
    ]

@api_router.get("/payment-config")
async def get_payment_config():
    config = await db.payment_config.find_one()
    if not config:
        # Return default config with correct format
        return {
            "titular": "Jose Luis Floss Dresch",
            "ci": "5206830",
            "entidad": "Ueno Bank",
            "numero_conta": "619675630",
            "moneda": "GS",
            "alias": "+595983837045",
            "pix": "67 992146071",
            "whatsapp": "+595983837045"
        }
    return PaymentConfig(**config)

# Admin Routes
@api_router.post("/admin/login")
async def admin_login(login_data: AdminLogin):
    admin = await db.admins.find_one({"email": login_data.email})
    if not admin or not verify_password(login_data.password, admin["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    
    access_token = create_access_token(data={"sub": admin["email"]})
    return {"access_token": access_token, "token_type": "bearer"}

@api_router.get("/admin/events", response_model=List[Event])
async def admin_get_events(current_admin=Depends(get_current_admin)):
    events = await db.events.find().to_list(length=None)
    return [Event(**event) for event in events]

@api_router.post("/admin/events", response_model=Event)
async def admin_create_event(event: EventCreate, current_admin=Depends(get_current_admin)):
    event_data = event.dict()
    event_data["id"] = str(uuid.uuid4())
    event_data["created_at"] = datetime.now(timezone.utc)
    
    await db.events.insert_one(event_data)
    return Event(**event_data)

@api_router.put("/admin/events/{event_id}", response_model=Event)
async def admin_update_event(event_id: str, event: EventCreate, current_admin=Depends(get_current_admin)):
    existing_event = await db.events.find_one({"id": event_id})
    if not existing_event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    update_data = event.dict()
    await db.events.update_one({"id": event_id}, {"$set": update_data})
    
    updated_event = await db.events.find_one({"id": event_id})
    return Event(**updated_event)

@api_router.delete("/admin/events/{event_id}")
async def admin_delete_event(event_id: str, current_admin=Depends(get_current_admin)):
    existing_event = await db.events.find_one({"id": event_id})
    if not existing_event:
        raise HTTPException(status_code=404, detail="Event not found")
    
    # Check if event date has passed
    from datetime import datetime
    event_date = datetime.fromisoformat(existing_event["date"])
    current_date = datetime.now()
    
    if event_date.date() >= current_date.date():
        raise HTTPException(
            status_code=400, 
            detail="Cannot delete event before its date has passed. Events can only be deleted after completion."
        )
    
    # Check if there are registrations for this event
    registrations = await db.registrations.find({"event_id": event_id}).to_list(length=1)
    if registrations:
        raise HTTPException(status_code=400, detail="Cannot delete event with existing registrations")
    
    await db.events.delete_one({"id": event_id})
    return {"message": "Event deleted successfully"}

@api_router.get("/admin/registrations/{event_id}")
async def admin_get_registrations(event_id: str, current_admin=Depends(get_current_admin)):
    registrations = await db.registrations.find({"event_id": event_id}).to_list(length=None)
    return [Registration(**reg) for reg in registrations]

@api_router.put("/admin/registrations/{registration_id}/payment")
async def admin_update_payment_status(registration_id: str, status: str, current_admin=Depends(get_current_admin)):
    await db.registrations.update_one(
        {"id": registration_id},
        {"$set": {"payment_status": status}}
    )
    
    updated_registration = await db.registrations.find_one({"id": registration_id})
    if not updated_registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    return Registration(**updated_registration)

@api_router.delete("/admin/registrations/{registration_id}")
async def admin_delete_registration(registration_id: str, current_admin=Depends(get_current_admin)):
    existing_registration = await db.registrations.find_one({"id": registration_id})
    if not existing_registration:
        raise HTTPException(status_code=404, detail="Registration not found")
    
    await db.registrations.delete_one({"id": registration_id})
    return {"message": "Registration deleted successfully"}

@api_router.delete("/admin/cleanup")
async def admin_cleanup_data(current_admin=Depends(get_current_admin)):
    # Delete all registrations first
    await db.registrations.delete_many({})
    
    # Delete all events
    await db.events.delete_many({})
    
    # Delete old payment config to force recreation
    await db.payment_config.delete_many({})
    
    return {"message": "All events, registrations and payment config have been deleted successfully"}

@api_router.put("/admin/payment-config")
async def admin_update_payment_config(config: PaymentConfig, current_admin=Depends(get_current_admin)):
    config_data = config.dict()
    config_data["id"] = str(uuid.uuid4())
    config_data["created_at"] = datetime.now(timezone.utc)
    
    await db.payment_config.delete_many({})  # Remove existing config
    await db.payment_config.insert_one(config_data)
    
    return config

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def startup_event():
    await init_admin()
    await init_payment_config()

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()