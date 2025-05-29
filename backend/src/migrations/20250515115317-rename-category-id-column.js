'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.renameColumn('products', 'category_id', 'category_id');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.renameColumn('products', 'category_id', 'category_id');
  }
  
};