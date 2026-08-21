'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Pages', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING
      },
      slug: {
        type: Sequelize.STRING
      },
      description: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      active: {
        type: Sequelize.ENUM('true','false'),
        defaultValue: 'true'
      },
      layout: {
        type: Sequelize.STRING
      },
      keyword_meta: {
        type: Sequelize.TEXT,
        allowNull:true
      },
      description_meta: {
        type: Sequelize.TEXT,
        allowNull:true

      },
      createdAt: {
        'field':'created_at',
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        'field':'updated_at',
        allowNull: false,
        type: Sequelize.DATE
      },
      deletedAt:{
        field:'deleted_at',
        type: Sequelize.DATE,
        allowNull: true,
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Pages');
  }
};