'use strict';

export async function up(queryInterface, Sequelize) {
    // В этой миграции ничего не делаем в up,
    // так как мы хотим удалить таблицы
    return Promise.resolve();
  },

export async function down(queryInterface, Sequelize) {
    // В down можно восстановить таблицы, если нужно
    return Promise.resolve();
  }