from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Category, Product
from app.schemas import CategoryOut, CategoryProductsOut, ProductOut

router = APIRouter(prefix="/api/categories", tags=["categories"])


@router.get("", response_model=list[CategoryOut])
def list_categories(db: Session = Depends(get_db)):
    rows = (
        db.query(Category, func.count(Product.id).label("product_count"))
        .outerjoin(Product, Product.category_id == Category.id)
        .filter(Category.status == "active")
        .group_by(Category.id)
        .all()
    )
    results = []
    for category, count in rows:
        item = CategoryOut.model_validate(category)
        item.product_count = count
        results.append(item)
    return results


@router.get("/{category_id}/products", response_model=CategoryProductsOut)
def get_category_products(category_id: int, db: Session = Depends(get_db)):
    category = db.query(Category).filter(Category.id == category_id).first()
    if not category:
        raise HTTPException(status_code=404, detail="Category not found.")

    products = (
        db.query(Product)
        .filter(Product.category_id == category_id, Product.status == "active")
        .all()
    )
    category_out = CategoryOut.model_validate(category)
    category_out.product_count = len(products)
    return CategoryProductsOut(
        category=category_out,
        products=[ProductOut.model_validate(p) for p in products],
    )
