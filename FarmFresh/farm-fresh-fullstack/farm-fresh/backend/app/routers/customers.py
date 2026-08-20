from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Customer
from app.schemas import (
    CustomerLogin,
    CustomerOut,
    CustomerRegister,
    ForgotPassword,
    TokenResponse,
)
from app.security import create_access_token, get_current_customer, hash_password, verify_password

router = APIRouter(prefix="/api/customers", tags=["customers"])


def _generate_customer_id(db: Session) -> str:
    count = db.query(Customer).count()
    return f"CUS{count + 1:03d}"


@router.post("/register", response_model=TokenResponse, status_code=status.HTTP_201_CREATED)
def register(payload: CustomerRegister, db: Session = Depends(get_db)):
    existing = db.query(Customer).filter(Customer.mobile_number == payload.mobile_number).first()
    if existing:
        raise HTTPException(status_code=400, detail="Mobile number is already registered.")

    customer = Customer(
        customer_id=_generate_customer_id(db),
        full_name=payload.full_name,
        mobile_number=payload.mobile_number,
        email=payload.email,
        village=payload.village,
        password=hash_password(payload.password),
    )
    db.add(customer)
    db.commit()
    db.refresh(customer)

    token = create_access_token({"sub": str(customer.id)})
    return TokenResponse(access_token=token, customer=CustomerOut.model_validate(customer))


@router.post("/login", response_model=TokenResponse)
def login(payload: CustomerLogin, db: Session = Depends(get_db)):
    customer = db.query(Customer).filter(Customer.mobile_number == payload.mobile_number).first()
    if not customer or not verify_password(payload.password, customer.password):
        raise HTTPException(status_code=401, detail="Invalid mobile number or password.")

    token = create_access_token({"sub": str(customer.id)})
    return TokenResponse(access_token=token, customer=CustomerOut.model_validate(customer))


@router.post("/forgot-password")
def forgot_password(payload: ForgotPassword, db: Session = Depends(get_db)):
    # In production this would trigger an SMS OTP. We respond generically
    # either way so we don't leak which numbers are registered.
    return {"message": "If that number is registered, an OTP has been sent."}


@router.get("/me", response_model=CustomerOut)
def get_profile(current_customer: Customer = Depends(get_current_customer)):
    return current_customer
