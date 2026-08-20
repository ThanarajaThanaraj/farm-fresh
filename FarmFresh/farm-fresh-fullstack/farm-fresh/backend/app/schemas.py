from datetime import datetime
from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field, field_validator


# ---------- Customer / Auth ----------

class CustomerRegister(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    mobile_number: str = Field(min_length=10, max_length=15)
    email: EmailStr
    village: str = Field(min_length=2, max_length=150)
    password: str = Field(min_length=6, max_length=100)

    @field_validator("mobile_number")
    @classmethod
    def validate_mobile(cls, v):
        if not v.isdigit():
            raise ValueError("Mobile number must contain digits only")
        return v


class CustomerLogin(BaseModel):
    mobile_number: str
    password: str


class ForgotPassword(BaseModel):
    mobile_number: str


class CustomerOut(BaseModel):
    id: int
    customer_id: str
    full_name: str
    mobile_number: str
    email: str
    village: str
    created_at: datetime

    class Config:
        from_attributes = True


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    customer: CustomerOut


# ---------- Category ----------

class CategoryOut(BaseModel):
    id: int
    category_name: str
    category_image: str
    status: str
    product_count: int = 0

    class Config:
        from_attributes = True


# ---------- Product ----------

class ProductOut(BaseModel):
    id: int
    category_id: int
    product_name: str
    description: str
    product_image: str
    images: List[str] = []
    price: float
    stock: int
    unit: str
    is_featured: bool
    is_popular: bool

    class Config:
        from_attributes = True

    @field_validator("images", mode="before")
    @classmethod
    def split_images(cls, v):
        if isinstance(v, str):
            return [i.strip() for i in v.split(",") if i.strip()]
        return v or []


class ProductDetailOut(ProductOut):
    category_name: Optional[str] = None
    freshness_info: str
    delivery_info: str


class CategoryProductsOut(BaseModel):
    category: CategoryOut
    products: List[ProductOut]


# ---------- Cart ----------

class CartItemCreate(BaseModel):
    product_id: int
    quantity: int = Field(default=1, ge=1)


class CartItemUpdate(BaseModel):
    quantity: int = Field(ge=1)


class CartItemOut(BaseModel):
    id: int
    product_id: int
    product_name: str
    product_image: str
    price: float
    unit: str
    quantity: int

    class Config:
        from_attributes = True
