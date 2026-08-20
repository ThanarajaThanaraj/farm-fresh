from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import CartItem, Customer, Product
from app.schemas import CartItemCreate, CartItemOut, CartItemUpdate
from app.security import get_current_customer

router = APIRouter(prefix="/api/cart", tags=["cart"])


def _serialize(item: CartItem) -> CartItemOut:
    return CartItemOut(
        id=item.id,
        product_id=item.product_id,
        product_name=item.product.product_name,
        product_image=item.product.product_image,
        price=item.product.price,
        unit=item.product.unit,
        quantity=item.quantity,
    )


@router.get("", response_model=list[CartItemOut])
def get_cart(
    current_customer: Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    items = db.query(CartItem).filter(CartItem.customer_id == current_customer.id).all()
    return [_serialize(i) for i in items]


@router.post("", response_model=list[CartItemOut], status_code=201)
def add_to_cart(
    payload: CartItemCreate,
    current_customer: Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    product = db.query(Product).filter(Product.id == payload.product_id).first()
    if not product:
        raise HTTPException(status_code=404, detail="Product not found.")
    if product.stock < payload.quantity:
        raise HTTPException(status_code=400, detail="Not enough stock available.")

    existing = (
        db.query(CartItem)
        .filter(CartItem.customer_id == current_customer.id, CartItem.product_id == payload.product_id)
        .first()
    )
    if existing:
        existing.quantity += payload.quantity
    else:
        db.add(CartItem(customer_id=current_customer.id, product_id=payload.product_id, quantity=payload.quantity))
    db.commit()

    items = db.query(CartItem).filter(CartItem.customer_id == current_customer.id).all()
    return [_serialize(i) for i in items]


@router.put("/{cart_id}", response_model=CartItemOut)
def update_cart_item(
    cart_id: int,
    payload: CartItemUpdate,
    current_customer: Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    item = (
        db.query(CartItem)
        .filter(CartItem.id == cart_id, CartItem.customer_id == current_customer.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found.")

    item.quantity = payload.quantity
    db.commit()
    db.refresh(item)
    return _serialize(item)


@router.delete("/{cart_id}", status_code=204)
def remove_cart_item(
    cart_id: int,
    current_customer: Customer = Depends(get_current_customer),
    db: Session = Depends(get_db),
):
    item = (
        db.query(CartItem)
        .filter(CartItem.id == cart_id, CartItem.customer_id == current_customer.id)
        .first()
    )
    if not item:
        raise HTTPException(status_code=404, detail="Cart item not found.")
    db.delete(item)
    db.commit()
    return None
