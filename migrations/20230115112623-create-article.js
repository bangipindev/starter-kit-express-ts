'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Articles', {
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
      category: {
        type: Sequelize.STRING
      },
      tag: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      description: {
        type: Sequelize.TEXT('long'),
        allowNull: true,
      },
      author: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      show_author: {
        type: Sequelize.ENUM('true','false'),
        defaultValue: 'true'
      },
      caption: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      status: {
        type: Sequelize.ENUM('true','false'),
        defaultValue:'true'
      },
      image: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      description_meta: {
        type: Sequelize.STRING,
        allowNull: true,
      },
      keyword_meta: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      read: {
        type: Sequelize.INTEGER,
        defaultValue:'0'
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
    await queryInterface.dropTable('Articles');
  }
};