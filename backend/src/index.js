import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import { config } from "dotenv";
import { createRequire } from "module";
import authRoutes from "./routes/authRoutes.js";
import categoryRoutes from "./routes/categoryRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import cartRoutes from "./routes/cartRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { sequelize } from '../config/config.cjs';

// const requires = createRequire(import.meta.url);
// const { sequelize } = requires("../config/config.cjs");

config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Создаем директории для загрузок, если они не существуют
const UPLOADS_DIR = path.join(__dirname, "..", "uploads"); // Теперь внутри backend/uploads
const uploadDirs = [
    path.join(UPLOADS_DIR, "products"),
    path.join(UPLOADS_DIR, "categories")
];

import fs from "fs";
uploadDirs.forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(UPLOADS_DIR));

// Инициализация моделей
import { initializeModels } from "./models/initializeModels.js";
initializeModels();

// Routes
app.use("/api", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/carts", cartRoutes);
app.use("/api/orders", orderRoutes);

const start = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync();
        app.listen(3001, "0.0.0.0", () => {
            // Добавлен хост '0.0.0.0'
            console.log(`Server is running on http://0.0.0.0:${PORT}`);
        });
    } catch (error) {
        console.error("Unable to connect to the database:", error);
    }
};

start();