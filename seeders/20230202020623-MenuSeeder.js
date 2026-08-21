'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
    
    await queryInterface.bulkInsert('Menus', [{
      parent: '1',
      name: "Primary Menu",
      slug:'primary-menu',
      'created_at': Sequelize.literal('CURRENT_TIMESTAMP'),
      'updated_at': Sequelize.literal('CURRENT_TIMESTAMP')
  }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Menus', null, { truncate : true});
  }
};
