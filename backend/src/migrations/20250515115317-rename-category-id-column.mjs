'use strict';

export async function up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('products', 'categoryId', 'category_id');
  },

export async function down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('products', 'category_id', 'categoryId');
  }