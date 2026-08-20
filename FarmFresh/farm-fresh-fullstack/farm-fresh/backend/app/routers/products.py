from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import or_
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Category, Product
from app.schemas import ProductDetailOut, ProductOut

router = APIRouter(prefix="/api/products", tags=["products"])


@router.get("/featured", response_model=list[ProductOut])
def featured_products(db: Session = Depends(get_db)):
    return (
        db.query(Product)
        .filter(Product.is_featured.is_(True), Product.status == "active")
        .limit(12)
        .all()
    )


@router.get("/popular", response_model=list[ProductOut])
def popular_products(db: Session = Depends(get_db)):
    return (
        db.query(Product)
        .filter(Product.is_popular.is_(True), Product.status == "active")
        .limit(12)
        .all()
    )


@router.get("/search", response_model=list[ProductOut])
def search_products(q: str = "", db: Session = Depends(get_db)):
    if not q.strip():
        return []
    like = f"%{q.strip()}%"
    return (
        db.query(Product)
        .join(Category, Product.category_id == Category.id)
        .filter(
            Product.status == "active",
            or_(Product.product_name.ilike(like), Category.category_name.ilike(like)),
        )
        .all()
    )


@router.get("/{product_id}", response_model=ProductDetailOut)
def get_product(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")
    out = ProductDetailOut.model_validate(product)
    out.category_name = product.category.category_name if product.category else None
    return out


@router.get("/{product_id}/related", response_model=list[ProductOut])
def related_products(product_id: int, db: Session = Depends(get_db)):
    product = db.query(Product).filter(Product.id == product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")

    return (
        db.query(Product)
        .filter(
            Product.category_id == product.category_id,
            Product.id != product.id,
            Product.status == "active",
        )
        .limit(8)
        .all()
    )
