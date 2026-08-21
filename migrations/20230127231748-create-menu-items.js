'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('MenuItems', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      label: {
        type: Sequelize.STRING
      },
      link: {
        type: Sequelize.STRING,
        allowNull:true
      },
      parent: {
        type: Sequelize.INTEGER,
        defaultValue:'0'
      },
      sort: {
        type: Sequelize.INTEGER,
        defaultValue:'0'
      },
      class: {
        type: Sequelize.STRING,
        allowNull: true
      },
      menu: {
        type: Sequelize.INTEGER
      },
      depth: {
        type: Sequelize.INTEGER,
        allowNull:true
      },
      createdAt: {
        field:'created_at',
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        field:'updated_at',
        allowNull: false,
        type: Sequelize.DATE
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('MenuItems');
  }
};