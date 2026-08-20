from sqlalchemy.orm import Session
from fastapi import HTTPException

from app.models.customer import Customer
from app.schemas.customer_schema import CustomerRegister, CustomerLogin
from app.utils.password import hash_password, verify_password
from app.utils.jwt_handler import create_access_token


# ==========================================
# Generate Customer ID
# ==========================================

def generate_customer_id(db: Session):

    last_customer = (
        db.query(Customer)
        .order_by(Customer.id.desc())
        .first()
    )

    if last_customer is None:
        return "CUS001"

    last_number = int(last_customer.customer_id.replace("CUS", ""))

    return f"CUS{last_number + 1:03d}"


# ==========================================
# Register Customer
# ==========================================

def register_customer(customer: CustomerRegister, db: Session):

    existing_customer = (
        db.query(Customer)
        .filter(Customer.mobile_number == customer.mobile_number)
        .first()
    )

    if existing_customer:
        raise HTTPException(
            status_code=400,
            detail="Mobile Number already exists"
        )

    if customer.password != customer.confirm_password:
        raise HTTPException(
            status_code=400,
            detail="Password and Confirm Password do not match"
        )

    customer_id = generate_customer_id(db)

    hashed_password = hash_password(customer.password)

    new_customer = Customer(
        customer_id=customer_id,
        full_name=customer.full_name,
        mobile_number=customer.mobile_number,
        email=customer.email,
        village=customer.village,
        password=hashed_password
    )

    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)

    return {
        "success": True,
        "message": "Customer Registered Successfully",
        "customer": {
            "customer_id": new_customer.customer_id,
            "full_name": new_customer.full_name,
            "mobile_number": new_customer.mobile_number,
            "email": new_customer.email,
            "village": new_customer.village
        }
    }


# ==========================================
# Login Customer
# ==========================================

def login_customer(login: CustomerLogin, db: Session):

    customer = (
        db.query(Customer)
        .filter(Customer.mobile_number == login.mobile_number)
        .first()
    )

    if customer is None:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    if not verify_password(login.password, customer.password):
        raise HTTPException(
            status_code=401,
            detail="Invalid Mobile Number or Password"
        )

    access_token = create_access_token(
        {
            "customer_id": customer.customer_id,
            "mobile_number": customer.mobile_number
        }
    )

    return {
        "success": True,
        "message": "Login Successful",
        "access_token": access_token,
        "token_type": "Bearer",
        "customer": {
            "customer_id": customer.customer_id,
            "full_name": customer.full_name,
            "mobile_number": customer.mobile_number,
            "email": customer.email,
            "village": customer.village
        }
    }


# ==========================================
# Get Customer Profile
# ==========================================

def get_customer_profile(customer_id: str, db: Session):

    customer = (
        db.query(Customer)
        .filter(Customer.customer_id == customer_id)
        .first()
    )

    if customer is None:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    return {
        "customer_id": customer.customer_id,
        "full_name": customer.full_name,
        "mobile_number": customer.mobile_number,
        "email": customer.email,
        "village": customer.village,
        "created_at": customer.created_at
    }