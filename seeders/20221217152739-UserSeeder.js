'use strict';
import bcrypt from 'bcryptjs'
module.exports = {
  async up (queryInterface, Sequelize) {
      const salt = await bcrypt.genSalt(10);
      await queryInterface.bulkInsert('Users', [{
        firstname: 'Bang',
        lastname: 'Ipin',
        username: 'bangipin',
        email: 'mogamoga@gmail.com',
        password: bcrypt.hashSync('12345678',salt),
        'created_at': Sequelize.literal('CURRENT_TIMESTAMP'),
        'updated_at': Sequelize.literal('CURRENT_TIMESTAMP')
      }], {});
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Users', null, {truncate: true});
  }
};
