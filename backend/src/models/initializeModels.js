import { createRequire } from "module";
import { User, initializeUserModels } from "./Users.js";
import { Category, initializeCategoryModels } from "./Category.js";
import { Product, initializeProductModels } from "./Products.js"
import { Cart, initializeCartModels, CartItem, initializeCartItemModels } from "./Cart.js";
import { initializeOrderItemModel, OrderItem } from "./OrderItems.js"
import { Order, initializeOrderModel } from "./Orders.js";
import { sequelize } from './config/config.js';

// const requires = createRequire(import.meta.url);
// const { sequelize } = requires("../config/config.cjs");

export const initializeModels = async () => {
    initializeUserModels(sequelize);
    initializeCategoryModels(sequelize);
    initializeProductModels(sequelize);
    initializeCartModels(sequelize);
    initializeCartItemModels(sequelize);
    initializeOrderItemModel(sequelize);
    initializeOrderModel(sequelize);

    try {
        // Для разработки можно использовать { force: true } для пересоздания таблиц
        // В продакшене используйте { alter: true } или миграции
        await sequelize.sync({ alter: true });
    } catch (error) {
        console.error('Ошибка синхронизации моделей с БД:', error);
        throw error;
    }

    const models = {
        User,
        Category,
        Product,
        Cart,
        CartItem,
        Order,
        OrderItem,
    };

    Object.values(models).forEach((model) => {
        if (model.associate) {
            model.associate(models);
        }
    });

    return models;
}