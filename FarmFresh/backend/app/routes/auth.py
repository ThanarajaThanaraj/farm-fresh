from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.config.database import get_db
from app.schemas.customer_schema import CustomerRegister, CustomerLogin
from app.services.auth_service import (
    register_customer,
    login_customer,
    get_customer_profile
)
from app.utils.jwt_handler import verify_token

router = APIRouter()


# =========================================
# Customer Registration
# =========================================
@router.post("/register")
def register(
    customer: CustomerRegister,
    db: Session = Depends(get_db)
):
    return register_customer(customer, db)


# =========================================
# Customer Login
# =========================================
@router.post("/login")
def login(
    customer: CustomerLogin,
    db: Session = Depends(get_db)
):
    return login_customer(customer, db)


from app.middleware.auth import get_current_customer


@router.get("/profile")
def profile(
    payload: dict = Depends(get_current_customer),
    db: Session = Depends(get_db)
):

    customer_id = payload["customer_id"]

    return get_customer_profile(customer_id, db)