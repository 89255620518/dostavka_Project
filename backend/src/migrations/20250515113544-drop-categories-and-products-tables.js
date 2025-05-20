'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // В этой миграции ничего не делаем в up,
    // так как мы хотим удалить таблицы
    return Promise.resolve();
  },

  async down(queryInterface, Sequelize) {
    // В down можно восстановить таблицы, если нужно
    return Promise.resolve();
  }
};