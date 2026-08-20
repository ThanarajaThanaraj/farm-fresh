from sqlalchemy import Column, Integer, String, DateTime
from datetime import datetime
from app.config.database import Base


class Customer(Base):
    __tablename__ = "customers"

    id = Column(Integer, primary_key=True, index=True)

    customer_id = Column(String(20), unique=True)

    full_name = Column(String(100))

    mobile_number = Column(String(15), unique=True)

    email = Column(String(100))

    village = Column(String(100))

    password = Column(String(255))

    created_at = Column(DateTime, default=datetime.utcnow)