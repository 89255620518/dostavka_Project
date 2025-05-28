'use strict';

export async function up(queryInterface, Sequelize) {
    // Проверяем существование колонки (защита от повторного выполнения)
    const tableInfo = await queryInterface.describeTable('products');
    if (!tableInfo.phone_number) {
      await queryInterface.addColumn('products', 'image_url', {
        type: Sequelize.STRING,
        allowNull: true,
      });
    }
  },

export async function down(queryInterface) {
    await queryInterface.removeColumn('products', 'image_url');
  }