from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.auth import get_current_user, require_admin
from app.database import get_db
from app.models import Purchase, Vehicle, User


router = APIRouter(
    prefix="/api/purchases",
    tags=["Purchases"],
)


# ============================================================
# PURCHASE VEHICLE
# ============================================================

@router.post(
    "/{vehicle_id}",
    status_code=status.HTTP_201_CREATED,
)
def purchase_vehicle(
    vehicle_id: int,
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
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

    purchase_price = vehicle.price

    vehicle.quantity -= 1

    purchase = Purchase(
        user_id=current_user.id,
        vehicle_id=vehicle.id,
        price=purchase_price,
    )

    db.add(purchase)
    db.commit()
    db.refresh(purchase)

    return {
        "message": "Vehicle purchased successfully",
        "purchase_id": purchase.id,
        "vehicle_id": vehicle.id,
        "vehicle": f"{vehicle.make} {vehicle.model}",
        "price": purchase.price,
        "remaining_stock": vehicle.quantity,
        "purchase_date": purchase.purchase_date,
    }


# ============================================================
# MY PURCHASES
# ============================================================

@router.get("/my")
def get_my_purchases(
    db: Session = Depends(get_db),
    current_user=Depends(get_current_user),
):
    purchases = (
        db.query(Purchase, Vehicle)
        .join(
            Vehicle,
            Purchase.vehicle_id == Vehicle.id,
        )
        .filter(
            Purchase.user_id == current_user.id
        )
        .order_by(
            Purchase.purchase_date.desc()
        )
        .all()
    )

    result = []

    for purchase, vehicle in purchases:
        result.append(
            {
                "id": purchase.id,
                "vehicle_id": vehicle.id,
                "make": vehicle.make,
                "model": vehicle.model,
                "category": vehicle.category,
                "price": purchase.price,
                "purchase_date": purchase.purchase_date,
            }
        )

    return result


# ============================================================
# ALL PURCHASES — ADMIN ONLY
# ============================================================

@router.get(
    "/all",
    dependencies=[Depends(require_admin)],
)
def get_all_purchases(
    db: Session = Depends(get_db),
):
    purchases = (
        db.query(Purchase, Vehicle, User)
        .join(
            Vehicle,
            Purchase.vehicle_id == Vehicle.id,
        )
        .join(
            User,
            Purchase.user_id == User.id,
        )
        .order_by(
            Purchase.purchase_date.desc()
        )
        .all()
    )

    result = []

    for purchase, vehicle, user in purchases:
        result.append(
            {
                "id": purchase.id,
                "vehicle_id": vehicle.id,
                "make": vehicle.make,
                "model": vehicle.model,
                "category": vehicle.category,
                "price": purchase.price,
                "purchase_date": purchase.purchase_date,
                "user_id": user.id,
                "user_name": user.name,
                "user_email": user.email,
            }
        )

    return result