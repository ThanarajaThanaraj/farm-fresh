-- Run this once as a MySQL admin (e.g. `mysql -u root -p < setup_mysql.sql`)
-- to create the database and application user used by the Farm Fresh backend.

CREATE DATABASE IF NOT EXISTS farm_fresh
  CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

CREATE USER IF NOT EXISTS 'farmfresh_user'@'localhost'
  IDENTIFIED WITH mysql_native_password BY 'FarmFresh@2026';

GRANT ALL PRIVILEGES ON farm_fresh.* TO 'farmfresh_user'@'localhost';
FLUSH PRIVILEGES;

-- Tables are created automatically on first run of the API (or seed.py)
-- via SQLAlchemy's Base.metadata.create_all().
