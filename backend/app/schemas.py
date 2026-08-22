from pydantic import BaseModel, EmailStr


class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: int
    name: str
    email: EmailStr
    role: str

    model_config = {
        "from_attributes": True
    }
    
class VehicleCreate(BaseModel):
    make: str
    model: str
    category: str
    price: int
    quantity: int


class VehicleResponse(BaseModel):
    id: int
    make: str
    model: str
    category: str
    price: int
    quantity: int

    model_config = {
        "from_attributes": True
    }
    
    
class RestockRequest(BaseModel):
    quantity: int
    