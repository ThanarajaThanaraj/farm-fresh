# Farm Fresh — Full Stack Project

A mobile-first e-commerce app for ordering farm-fresh milk, meat, fish, eggs and
more directly from village farmers. This package contains **two independent
projects**:

```
farm-fresh/
├── frontend/   React 19 + Vite + Tailwind CSS (customer storefront)
└── backend/    FastAPI + SQLAlchemy (REST API + auth + database)
```

Both run separately (two terminal windows / two processes) and talk to each
other over HTTP.

---

## 1. Backend setup (FastAPI + MySQL)

**Requirements:** Python 3.10+, MySQL Server 8.0+ (MySQL is the default and
recommended database — this whole flow has been tested end to end)

### 1a. Install & start MySQL
If you don't already have MySQL running:

```bash
# Ubuntu/Debian
sudo apt-get install mysql-server
sudo service mysql start        # or: sudo systemctl start mysql

# macOS (Homebrew)
brew install mysql
brew services start mysql
```

### 1b. Create the database and app user
A ready-made script is included:

```bash
cd backend
mysql -u root -p < setup_mysql.sql
```

This creates a `farm_fresh` database and a `farmfresh_user` account with a
default password (`FarmFresh@2026`) already wired into `.env.example`.
**Change this password** before deploying anywhere beyond your own machine —
just edit both `setup_mysql.sql` and `.env` consistently.

If you'd rather use your own MySQL user/credentials, skip this script and
just create the database yourself:
```sql
CREATE DATABASE farm_fresh CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```
then set `DATABASE_URL` in `.env` accordingly (see below).

### 1c. Install Python dependencies
```bash
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt

cp .env.example .env
```
`.env.example` already points at the MySQL database/user created in step 1b —
no edits needed if you used `setup_mysql.sql` as-is.

### 1d. Seed sample data (categories + products)
```bash
python seed.py
```
Tables are created automatically on first run (via SQLAlchemy), then
populated with 10 categories and 16 products.

### 1e. Run the API
```bash
uvicorn app.main:app --reload --port 8000
```

- API base URL: `http://localhost:8000/api`
- Interactive docs (Swagger): `http://localhost:8000/docs`
- Health check: `http://localhost:8000/api/health`

### Prefer SQLite instead?
For zero-setup local dev without installing MySQL, set in `.env`:
```
DATABASE_URL=sqlite:///./farm_fresh.db
```
Everything else (seed.py, uvicorn command) works identically.

---

## 2. Frontend setup (React + Vite)

**Requirements:** Node.js 18+

```bash
cd frontend
npm install

cp .env.example .env
# VITE_API_BASE_URL=http://localhost:8000/api  (already the default)

npm run dev
```

- App runs at: `http://localhost:5173`
- Make sure the backend (step 1) is running first, otherwise the storefront
  will show a "could not load" message.

### Build for production
```bash
npm run build      # outputs to frontend/dist
npm run preview    # preview the production build locally
```

---

## What's implemented

**Auth**
- Customer registration (name, mobile, email, village, password)
- Login with mobile number + password, JWT-based sessions
- Forgot-password flow (stubbed OTP endpoint — wire up an SMS provider for production)
- Protected customer dashboard route

**Storefront**
- Home page: categories, featured products, popular products, search
- Category page listing all products in a category
- Product details page with gallery, quantity selector, related products, Add to Cart / Buy Now
- Search across products & categories

**Cart**
- Add / update quantity / remove items
- Persistent per-customer cart (stored server-side, tied to the logged-in account)
- Order summary with delivery charge and grand total

## Notes
- Passwords are hashed with bcrypt; sessions use JWT bearer tokens (7-day expiry by default).
- Product images use placeholder.co images by default — swap `product_image` /
  `category_image` values in the database (or `seed.py`) for real photos.
- CORS is restricted to `http://localhost:5173` by default — update
  `CORS_ORIGINS` in `backend/.env` for other origins/deployments.
- MySQL is the default database, verified working end-to-end (registration,
  login, cart, products, categories all tested directly against MySQL 8.0).
  The default credentials in `setup_mysql.sql` / `.env.example` are meant for
  local development — change them before deploying anywhere shared.
