from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import (
    get_current_user_id,
    require_admin,
)
from app.database import get_db
from app.models import Vehicle
from app.schemas import (
    RestockRequest,
    VehicleCreate,
    VehicleResponse,
)


router = APIRouter(
    prefix="/api/vehicles",
    tags=["Vehicles"],
)


# ============================================================
# ADD VEHICLE
# ============================================================

@router.post(
    "",
    response_model=VehicleResponse,
    status_code=status.HTTP_201_CREATED,
)
def add_vehicle(
    vehicle_data: VehicleCreate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    vehicle = Vehicle(
        make=vehicle_data.make,
        model=vehicle_data.model,
        category=vehicle_data.category,
        price=vehicle_data.price,
        quantity=vehicle_data.quantity,
    )

    db.add(vehicle)
    db.commit()
    db.refresh(vehicle)

    return vehicle


# ============================================================
# GET ALL VEHICLES
# ============================================================

@router.get(
    "",
    response_model=list[VehicleResponse],
)
def get_vehicles(
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    vehicles = db.query(Vehicle).all()

    return vehicles


# ============================================================
# SEARCH VEHICLES
# ============================================================

@router.get(
    "/search",
    response_model=list[VehicleResponse],
)
def search_vehicles(
    make: str | None = None,
    model: str | None = None,
    category: str | None = None,
    min_price: int | None = None,
    max_price: int | None = None,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    query = db.query(Vehicle)

    if make:
        query = query.filter(
            Vehicle.make.ilike(f"%{make}%")
        )

    if model:
        query = query.filter(
            Vehicle.model.ilike(f"%{model}%")
        )

    if category:
        query = query.filter(
            Vehicle.category.ilike(f"%{category}%")
        )

    if min_price is not None:
        query = query.filter(
            Vehicle.price >= min_price
        )

    if max_price is not None:
        query = query.filter(
            Vehicle.price <= max_price
        )

    return query.all()


# ============================================================
# UPDATE VEHICLE
# ============================================================

@router.put(
    "/{vehicle_id}",
    response_model=VehicleResponse,
)
def update_vehicle(
    vehicle_id: int,
    vehicle_data: VehicleCreate,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    vehicle = (
        db.query(Vehicle)
        .filter(Vehicle.id == vehicle_id)
        .first()
    )

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    vehicle.make = vehicle_data.make
    vehicle.model = vehicle_data.model
    vehicle.category = vehicle_data.category
    vehicle.price = vehicle_data.price
    vehicle.quantity = vehicle_data.quantity

    db.commit()
    db.refresh(vehicle)

    return vehicle


# ============================================================
# DELETE VEHICLE — ADMIN ONLY
# ============================================================

@router.delete(
    "/{vehicle_id}",
    status_code=status.HTTP_204_NO_CONTENT,
)
def delete_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(require_admin),
):
    vehicle = (
        db.query(Vehicle)
        .filter(Vehicle.id == vehicle_id)
        .first()
    )

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    db.delete(vehicle)
    db.commit()

    return None


# ============================================================
# PURCHASE VEHICLE
# ============================================================

@router.post(
    "/{vehicle_id}/purchase",
    response_model=VehicleResponse,
)
def purchase_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
    current_user_id: int = Depends(get_current_user_id),
):
    vehicle = (
        db.query(Vehicle)
        .filter(Vehicle.id == vehicle_id)
        .first()
    )

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    if vehicle.quantity <= 0:
        raise HTTPException(
            status_code=400,
            detail="Vehicle is out of stock",
        )

    vehicle.quantity -= 1

    db.commit()
    db.refresh(vehicle)

    return vehicle


# ============================================================
# RESTOCK VEHICLE — ADMIN ONLY
# ============================================================

@router.post(
    "/{vehicle_id}/restock",
    response_model=VehicleResponse,
)
def restock_vehicle(
    vehicle_id: int,
    restock_data: RestockRequest,
    db: Session = Depends(get_db),
    current_user=Depends(require_admin),
):
    vehicle = (
        db.query(Vehicle)
        .filter(Vehicle.id == vehicle_id)
        .first()
    )

    if not vehicle:
        raise HTTPException(
            status_code=404,
            detail="Vehicle not found",
        )

    if restock_data.quantity <= 0:
        raise HTTPException(
            status_code=400,
            detail="Restock quantity must be greater than zero",
        )

    vehicle.quantity += restock_data.quantity

    db.commit()
    db.refresh(vehicle)

    return vehicle