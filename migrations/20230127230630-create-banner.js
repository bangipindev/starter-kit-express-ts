'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Banners', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      title: {
        type: Sequelize.STRING
      },
      image: {
        type: Sequelize.STRING,
        allowNull:true
      },
      link_url: {
        type: Sequelize.STRING,
        allowNull:true
      },
      status: {
        type: Sequelize.ENUM('true','false'),
        defaultValue:'true'
      },
      reatedAt: {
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
    await queryInterface.dropTable('Banners');
  }
};