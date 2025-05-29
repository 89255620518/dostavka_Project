module.exports = {
  async up(queryInterface, Sequelize) {
    // Удаляем таблицы в правильном порядке (сначала products, потом categories)
    await queryInterface.dropTable('products');
    await queryInterface.dropTable('categories');
    
  },

  async down(queryInterface, Sequelize) {
    // Восстановление таблиц потребует полного пересоздания структуры,
    // что лучше делать через отдельные миграции
    return Promise.resolve();
  }
};