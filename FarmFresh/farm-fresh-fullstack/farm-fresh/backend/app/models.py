from datetime import datetime

from sqlalchemy import (
    Boolean,
    Column,
    DateTime,
    Float,
    ForeignKey,
    Integer,
    String,
    Text,
)
from sqlalchemy.orm import relationship

from app.database import Base


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(String(20), unique=True, index=True, nullable=False)  # e.g. CUS001
    full_name = Column(String(120), nullable=False)
    mobile_number = Column(String(15), unique=True, index=True, nullable=False)
    email = Column(String(150), nullable=False)
    village = Column(String(150), nullable=False)
    password = Column(String(255), nullable=False)  # hashed
    created_at = Column(DateTime, default=datetime.utcnow)

    cart_items = relationship("CartItem", back_populates="customer", cascade="all, delete-orphan")


class Category(Base):
    __tablename__ = "categories"

    id = Column(Integer, primary_key=True, index=True)
    category_name = Column(String(120), nullable=False)
    category_image = Column(String(500), nullable=False)
    status = Column(String(20), default="active")

    products = relationship("Product", back_populates="category")


class Product(Base):
    __tablename__ = "products"

    id = Column(Integer, primary_key=True, index=True)
    category_id = Column(Integer, ForeignKey("categories.id"), nullable=False)
    product_name = Column(String(150), nullable=False)
    description = Column(Text, default="")
    product_image = Column(String(500), nullable=False)
    images = Column(Text, default="")  # comma-separated extra image URLs
    price = Column(Float, nullable=False)
    stock = Column(Integer, default=0)
    unit = Column(String(30), default="Kg")  # Kg / Litre / Piece
    is_featured = Column(Boolean, default=False)
    is_popular = Column(Boolean, default=False)
    freshness_info = Column(String(255), default="Sourced fresh from local village farms.")
    delivery_info = Column(String(255), default="Delivered within 24 hours of order.")
    status = Column(String(20), default="active")

    category = relationship("Category", back_populates="products")


class CartItem(Base):
    __tablename__ = "cart"

    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(Integer, ForeignKey("customers.id"), nullable=False)
    product_id = Column(Integer, ForeignKey("products.id"), nullable=False)
    quantity = Column(Integer, default=1)
    created_at = Column(DateTime, default=datetime.utcnow)

    customer = relationship("Customer", back_populates="cart_items")
    product = relationship("Product")
