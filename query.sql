DROP DATABASE IF EXISTS nutricion;
CREATE DATABASE IF NOT EXISTS nutricion;
USE nutricion;
-- =========================
-- 1️⃣ TABLAS MAESTRAS
-- =========================
CREATE TABLE heightTypes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE weightTypes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    type VARCHAR(50),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE genres (
    id INT AUTO_INCREMENT PRIMARY KEY,
    genre VARCHAR(50),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE activityTypes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
CREATE TABLE personalTargets (
    id INT AUTO_INCREMENT PRIMARY KEY,
    target VARCHAR(255),
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
-- =========================
-- 2️⃣ USERS
-- =========================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    bornDate DATE,
    height FLOAT,
    weight FLOAT,
    totalCalories FLOAT,
    heightTypeId INT,
    weightTypeId INT,
    genreId INT,
    activityTypeId INT,
    personalTargetId INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (heightTypeId) REFERENCES heightTypes(id),
    FOREIGN KEY (weightTypeId) REFERENCES weightTypes(id),
    FOREIGN KEY (genreId) REFERENCES genres(id),
    FOREIGN KEY (activityTypeId) REFERENCES activityTypes(id),
    FOREIGN KEY (personalTargetId) REFERENCES personalTargets(id)
);
-- =========================
-- 3️⃣ FOODS
-- =========================
CREATE TABLE foods (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    brand VARCHAR(255),
    isLiquid BOOLEAN,
    isPublic BOOLEAN,
    userId INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
-- =========================
-- 4️⃣ INGREDIENTS
-- =========================
CREATE TABLE ingredients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255),
    brand VARCHAR(255),
    calories FLOAT,
    proteines FLOAT,
    carbohydrates FLOAT,
    totalFats FLOAT,
    fibers FLOAT,
    isLiquid BOOLEAN,
    isPublic BOOLEAN,
    userId INT,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (userId) REFERENCES users(id) ON DELETE CASCADE
);
-- =========================
-- 5️⃣ TABLA INTERMEDIA
-- =========================
CREATE TABLE foodIngredients (
    id INT AUTO_INCREMENT PRIMARY KEY,
    foodId INT NOT NULL,
    ingredientId INT NOT NULL,
    quantity FLOAT NOT NULL,
    createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (foodId) REFERENCES foods(id) ON DELETE CASCADE,
    FOREIGN KEY (ingredientId) REFERENCES ingredients(id) ON DELETE CASCADE
);