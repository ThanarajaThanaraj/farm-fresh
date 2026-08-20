from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.config import settings
from app.database import Base, engine
from app.routers import cart, categories, customers, products

# Creates tables automatically if they don't exist yet (handy for the
# SQLite dev default; for MySQL you can also manage schema separately).
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Farm Fresh API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.cors_origin_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(customers.router)
app.include_router(categories.router)
app.include_router(products.router)
app.include_router(cart.router)


@app.get("/api/health")
def health_check():
    return {"status": "ok", "service": "farm-fresh-api"}
