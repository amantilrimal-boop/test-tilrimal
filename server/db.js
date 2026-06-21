import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "path";

dotenv.config({ path: path.resolve(process.cwd(), ".env.local") });
dotenv.config();

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || "127.0.0.1",
  user: process.env.MYSQL_USER || "root",
  password: process.env.MYSQL_PASSWORD || "",
  database: process.env.MYSQL_DATABASE || "new-tilrimal",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

export async function query(sql, params = []) {
  const [rows] = await pool.execute(sql, params);
  return rows;
}

export function initDb() {
  return pool;
}

export async function ensureSchema() {
  await query(`
    CREATE TABLE IF NOT EXISTS destinations (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      titleAr VARCHAR(255) NOT NULL,
      titleEn VARCHAR(255) NOT NULL,
      descriptionAr TEXT NOT NULL,
      descriptionEn TEXT NOT NULL,
      image VARCHAR(1024) NOT NULL,
      featured TINYINT(1) NOT NULL DEFAULT 0,
      slug VARCHAR(255) NOT NULL UNIQUE,
      \`order\` INT DEFAULT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS offers (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      titleAr VARCHAR(255) NOT NULL,
      titleEn VARCHAR(255) NOT NULL,
      descriptionAr TEXT NOT NULL,
      descriptionEn TEXT NOT NULL,
      price DECIMAL(10,2) NOT NULL DEFAULT 0,
      duration VARCHAR(255) NOT NULL,
      country VARCHAR(255) NOT NULL,
      image VARCHAR(1024) NOT NULL,
      featured TINYINT(1) NOT NULL DEFAULT 0,
      slug VARCHAR(255) NOT NULL UNIQUE,
      startDate DATE DEFAULT NULL,
      endDate DATE DEFAULT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS contactMessages (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(255) DEFAULT NULL,
      subject VARCHAR(255) NOT NULL,
      message TEXT NOT NULL,
      \`read\` TINYINT(1) NOT NULL DEFAULT 0,
      createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS settings (
      \`key\` VARCHAR(255) NOT NULL UNIQUE,
      value VARCHAR(1024) NOT NULL
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS users (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password VARCHAR(255) NOT NULL,
      role VARCHAR(50) NOT NULL DEFAULT 'user',
      createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  await query(`
    CREATE TABLE IF NOT EXISTS bookings (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      user_id INT UNSIGNED NOT NULL,
      destination_id INT UNSIGNED DEFAULT NULL,
      offer_id INT UNSIGNED DEFAULT NULL,
      startDate DATE DEFAULT NULL,
      endDate DATE DEFAULT NULL,
      guests INT DEFAULT 1,
      total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
        first_name VARCHAR(191),
        last_name VARCHAR(191),
        contact_email VARCHAR(191),
        contact_mobile VARCHAR(64),
        room_type VARCHAR(64),
        status VARCHAR(32) NOT NULL DEFAULT 'pending',
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // Ensure new columns exist for older databases
  await query(`ALTER TABLE bookings
    ADD COLUMN IF NOT EXISTS first_name VARCHAR(191),
    ADD COLUMN IF NOT EXISTS last_name VARCHAR(191),
    ADD COLUMN IF NOT EXISTS contact_email VARCHAR(191),
    ADD COLUMN IF NOT EXISTS contact_mobile VARCHAR(64),
    ADD COLUMN IF NOT EXISTS room_type VARCHAR(64),
    ADD COLUMN IF NOT EXISTS status VARCHAR(32) NOT NULL DEFAULT 'pending'
  `).catch(() => {});

  await query(`
    CREATE TABLE IF NOT EXISTS payments (
      id INT UNSIGNED PRIMARY KEY AUTO_INCREMENT,
      booking_id INT UNSIGNED DEFAULT NULL,
      user_id INT UNSIGNED NOT NULL,
      provider VARCHAR(255) NOT NULL,
      provider_reference VARCHAR(255) DEFAULT NULL,
      amount DECIMAL(10,2) NOT NULL DEFAULT 0,
        currency VARCHAR(8) DEFAULT 'SAR',
        status VARCHAR(32) NOT NULL DEFAULT 'pending',
        provider_payload JSON DEFAULT NULL,
        metadata JSON DEFAULT NULL,
        createdAt TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
  `);

  // Ensure new payments columns exist
  await query(`ALTER TABLE payments
    ADD COLUMN IF NOT EXISTS currency VARCHAR(8) DEFAULT 'SAR',
    ADD COLUMN IF NOT EXISTS provider_payload JSON DEFAULT NULL
  `).catch(() => {});
}
