from fastapi import FastAPI

from app.database import Base, engine
from app.routes.auth import router as auth_router
from app.routes.vehicles import router as vehicle_router

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Car Dealership Inventory API",
    description="REST API for managing car dealership inventory",
    version="1.0.0",
)


app.include_router(auth_router)
app.include_router(vehicle_router)

@app.get("/")
def root():
    return {
        "message": "Car Dealership Inventory API is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy"
    }