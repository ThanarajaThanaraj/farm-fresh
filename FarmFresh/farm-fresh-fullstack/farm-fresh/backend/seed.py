"""
Populates the database with sample categories and products, downloading
REAL photos (from LoremFlickr, a free real-photo-by-keyword service) and
storing the actual image bytes directly in MySQL (LONGBLOB columns) —
not just URLs, and not generated placeholder graphics.

If a photo can't be downloaded (no internet, service unreachable), this
falls back to a generated placeholder image automatically so seeding never
fails outright.

If DATABASE_URL points at MySQL, this script will also create the
database and app user automatically (asking for your MySQL root/admin
password once) before creating tables and inserting sample data —
so this is the ONLY command you need to run to get MySQL fully set up:

    python seed.py

If DATABASE_URL points at SQLite, database creation is skipped (SQLite
creates the file automatically) and this just creates tables + seeds data.
"""
import getpass
from io import BytesIO
from urllib.parse import quote, unquote, urlparse

import requests
from PIL import Image, ImageDraw, ImageFont

from app.config import settings


def ensure_mysql_database_and_user():
    """Connects to the MySQL server as an admin user and creates the
    application database + app user if they don't already exist, matching
    what DATABASE_URL expects. Skipped entirely for non-MySQL URLs."""
    if not settings.database_url.startswith("mysql"):
        return

    import pymysql

    parsed = urlparse(settings.database_url.replace("mysql+pymysql", "mysql"))
    app_user = unquote(parsed.username or "")
    app_password = unquote(parsed.password or "")
    host = parsed.hostname or "localhost"
    port = parsed.port or 3306
    db_name = parsed.path.lstrip("/")

    print(f"Connecting to MySQL at {host}:{port} to set up database '{db_name}'...")
    admin_user = input("MySQL admin username [root]: ").strip() or "root"
    admin_password = getpass.getpass(f"MySQL password for '{admin_user}': ")

    conn = None
    try:
        conn = pymysql.connect(host=host, port=port, user=admin_user, password=admin_password)
    except pymysql.err.OperationalError as exc:
        print(f"\nCould not connect to MySQL as '{admin_user}': {exc}")
        print("Double-check the username/password and that MySQL is running, then try again.\n")
        raise SystemExit(1)

    try:
        with conn.cursor() as cursor:
            cursor.execute(
                f"CREATE DATABASE IF NOT EXISTS `{db_name}` "
                "CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci"
            )
            if app_user and app_user != admin_user:
                cursor.execute(
                    "CREATE USER IF NOT EXISTS %s@'localhost' IDENTIFIED WITH mysql_native_password BY %s",
                    (app_user, app_password),
                )
                cursor.execute(f"GRANT ALL PRIVILEGES ON `{db_name}`.* TO %s@'localhost'", (app_user,))
                cursor.execute("FLUSH PRIVILEGES")
        conn.commit()
        print(f"Database '{db_name}' and user '{app_user}' are ready.")
    finally:
        conn.close()


from app.database import Base, SessionLocal, engine
from app.models import Category, Product, ProductImage

# (category_name, search keywords for real photos, fallback placeholder color)
CATEGORIES = [
    ("Milk & Dairy", "milk,dairy", "#4a7a4e"),
    ("Goat Farm", "goat,farm", "#699659"),
    ("Chicken Farm", "chicken,farm", "#d68c26"),
    ("Eggs", "eggs,basket", "#e8a33d"),
    ("Fresh Water Fish", "freshwater,fish", "#2f5233"),
    ("Sea Fish", "sea,fish,market", "#385f3c"),
    ("Fresh Water Prawn", "prawn,shrimp", "#4a7a4e"),
    ("Sea Prawn", "shrimp,seafood", "#699659"),
    ("Crab", "crab,seafood", "#c1502e"),
    ("Meat", "meat,mutton", "#8fb480"),
]

PRODUCTS = [
    # (category_name, product_name, search keywords, price, unit, stock, featured, popular)
    ("Milk & Dairy", "Cow Milk", "cow,milk", 60, "Litre", 50, True, True),
    ("Milk & Dairy", "Goat Milk", "goat,milk", 120, "Litre", 20, False, True),
    ("Goat Farm", "Goat Meat", "goat,meat", 850, "Kg", 15, True, False),
    ("Chicken Farm", "Country Chicken", "chicken", 420, "Kg", 25, True, True),
    ("Chicken Farm", "Broiler Chicken", "chicken,poultry", 220, "Kg", 40, False, True),
    ("Eggs", "Country Eggs", "eggs,brown", 90, "Piece", 200, True, False),
    ("Eggs", "White Eggs", "eggs,white", 70, "Piece", 300, False, True),
    ("Eggs", "Quail Eggs", "quail,eggs", 150, "Piece", 100, False, False),
    ("Eggs", "Duck Eggs", "duck,eggs", 110, "Piece", 80, False, False),
    ("Fresh Water Fish", "Rohu Fish", "fish,river", 260, "Kg", 30, True, True),
    ("Fresh Water Fish", "Catla Fish", "fish,carp", 240, "Kg", 30, False, False),
    ("Sea Fish", "Seer Fish", "fish,mackerel", 650, "Kg", 20, True, False),
    ("Fresh Water Prawn", "River Prawn", "prawn,river", 480, "Kg", 18, False, True),
    ("Sea Prawn", "Tiger Prawn", "shrimp,tiger", 620, "Kg", 15, True, False),
    ("Crab", "Sea Crab", "crab", 550, "Kg", 12, False, False),
    ("Meat", "Country Mutton", "mutton,goat", 900, "Kg", 10, False, True),
]


def _load_font(size):
    try:
        return ImageFont.load_default(size=size)
    except TypeError:
        return ImageFont.load_default()


def generate_placeholder_bytes(text: str, bg_hex: str, size=(500, 375)) -> bytes:
    """Fallback only: a simple generated image, used if a real photo can't
    be downloaded (e.g. no internet connection when seeding)."""
    img = Image.new("RGB", size, bg_hex)
    draw = ImageDraw.Draw(img)
    font = _load_font(28)
    words, lines, current = text.split(), [], ""
    for word in words:
        trial = f"{current} {word}".strip()
        if draw.textlength(trial, font=font) > size[0] - 60:
            lines.append(current)
            current = word
        else:
            current = trial
    if current:
        lines.append(current)
    line_height = 36
    y = (size[1] - line_height * len(lines)) / 2
    for line in lines:
        w = draw.textlength(line, font=font)
        draw.text(((size[0] - w) / 2, y), line, fill="#fbf8f2", font=font)
        y += line_height
    buffer = BytesIO()
    img.save(buffer, format="PNG")
    return buffer.getvalue()


def download_real_photo(keywords: str, size=(500, 375), timeout=10):
    """Downloads a real photo matching the given keywords from LoremFlickr.
    Returns (bytes, mimetype) on success, or (None, None) on any failure."""
    url = f"https://loremflickr.com/{size[0]}/{size[1]}/{quote(keywords)}"
    try:
        response = requests.get(url, timeout=timeout, allow_redirects=True)
        response.raise_for_status()
        content_type = response.headers.get("Content-Type", "image/jpeg")
        if not content_type.startswith("image/") or len(response.content) < 500:
            return None, None
        return response.content, content_type
    except requests.RequestException:
        return None, None


def get_image_bytes(label: str, keywords: str, bg_hex: str, size=(500, 375)):
    """Tries a real photo first, falls back to a generated placeholder."""
    real_bytes, mimetype = download_real_photo(keywords, size=size)
    if real_bytes:
        print(f"  ✓ downloaded real photo for '{label}'")
        return real_bytes, mimetype
    print(f"  ! could not download a photo for '{label}' — using a generated placeholder instead")
    return generate_placeholder_bytes(label, bg_hex, size=size), "image/png"


def run():
    ensure_mysql_database_and_user()
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        if db.query(Category).count() > 0:
            print("Database already seeded. Skipping.")
            return

        print("Downloading category images...")
        name_to_category = {}
        color_by_name = {}
        for cat_name, keywords, color in CATEGORIES:
            color_by_name[cat_name] = color
            image_bytes, mimetype = get_image_bytes(cat_name, keywords, color, size=(300, 300))
            category = Category(
                category_name=cat_name,
                image_data=image_bytes,
                image_mimetype=mimetype,
                status="active",
            )
            db.add(category)
            db.flush()
            name_to_category[cat_name] = category

        print("Downloading product images...")
        for cat_name, product_name, keywords, price, unit, stock, featured, popular in PRODUCTS:
            category = name_to_category[cat_name]
            color = color_by_name[cat_name]

            image_bytes, mimetype = get_image_bytes(product_name, keywords, color)
            product = Product(
                category_id=category.id,
                product_name=product_name,
                description=f"Farm-fresh {product_name.lower()}, sourced directly from village farmers.",
                image_data=image_bytes,
                image_mimetype=mimetype,
                price=price,
                stock=stock,
                unit=unit,
                is_featured=featured,
                is_popular=popular,
                status="active",
            )
            db.add(product)
            db.flush()

            # Two extra gallery photos per product, also real (or placeholder), stored in MySQL
            for sort_order in (1, 2):
                gallery_bytes, gallery_mimetype = get_image_bytes(
                    f"{product_name} #{sort_order}", keywords, color
                )
                db.add(
                    ProductImage(
                        product_id=product.id,
                        image_data=gallery_bytes,
                        image_mimetype=gallery_mimetype,
                        sort_order=sort_order,
                    )
                )

        db.commit()
        print(f"Seeded {len(CATEGORIES)} categories and {len(PRODUCTS)} products, images stored in MySQL.")
    finally:
        db.close()


if __name__ == "__main__":
    run()