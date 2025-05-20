import { Model, DataTypes } from "sequelize";

class OrderItem extends Model {
    constructor() {
        this.id = undefined;
        this.orderId = undefined;
        this.productId = undefined;
        this.name = undefined;
        this.quantity = undefined;
        this.price = undefined;
        this.total = undefined;
        this.created_at = undefined;
        this.updated_at = undefined;
    }

}

const initializeOrderItemModel = (sequelize) => {
    OrderItem.init(
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            orderId: {
                type: DataTypes.INTEGER,
                allowNull: false,
                references: {
                    model: "orders",
                    key: "id",
                },
            },
            productId: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            quantity: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            price: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
            total: {
                type: DataTypes.DECIMAL(10, 2),
                allowNull: false,
            },
        },
        {
            sequelize,
            modelName: "OrderItem",
            tableName: "order_items",
            timestamps: true,
        }
    );

    return OrderItem;
};

export { initializeOrderItemModel, OrderItem };