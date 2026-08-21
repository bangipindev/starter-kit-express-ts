'use strict';
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Users', {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      firstname: {
        type: Sequelize.STRING,
        required: [true, "Please provide a firstname"]
      },
      lastname: {
        type: Sequelize.STRING,
        required: [true, "Please provide a lastname"]
      },
      username: {
        type: Sequelize.STRING,
        required: [true, "Please provide a username"]
      },
      email: {
        type: Sequelize.STRING,
        required: [true, "Please provide a email"],
        unique: true,
        match: [
            /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
            "Please fill a valid email address",
        ],
      },
      password: {
        type: Sequelize.STRING,
        required: [true, "Please add a password"],
        minlength: 6,
        select: false,
      },
      refresh_token: {
        type: Sequelize.STRING
      },
      reset_password_token: {
        type: Sequelize.STRING
      },
      reset_password_expire: {
        type: Sequelize.DATE
      },
      createdAt: {
        field:'created_at',
        allowNull: false,
        type: "TIMESTAMP",
        defaultValue: Sequelize.fn('NOW')
      },
      updatedAt: {
        field:'updated_at',
        allowNull: false,
        type: "TIMESTAMP",
        defaultValue: Sequelize.fn('NOW')
      },
      deletedAt:{
        field:'deleted_at',
        type: Sequelize.DATE,
        allowNull: true,
      }
    });
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Users');
  }
};