from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.auth import router as auth_router
from app.routes.auth import router as auth_router
from app.routes.category import router as category_router
from app.routes.product import router as product_router

app = FastAPI(
    title="Fresh Farm API",
    version="1.0.0"
)

# Enable CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],  # React Vite frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    auth_router,
    prefix="/api/auth",
    tags=["Authentication"]
)

app.include_router(auth_router, prefix="/api/auth", tags=["Authentication"])
app.include_router(category_router, prefix="/api")
app.include_router(product_router, prefix="/api")

@app.get("/")
def home():
    return {"message": "Fresh Farm Backend Running Successfully 🚀"}