'use strict';

module.exports = {
  async up (queryInterface, Sequelize) {
  
    await queryInterface.bulkInsert('Settings', [{
        domain: 'mogamoga.com',
        site_title: "Belajar sekali gak bakal masuk",
        slogan:'belajar simpel tanpa ngedumel',
        site_description : "Situs belajar berulang ulang kali",
        phone_number: '085747875865',
        address: 'Daerah Istimewa Yogyakarta',
        email : 'mogamoga@gmail.com',
        logo:'logo.png',
        favicon: 'favicon.png',
        // 'created_at': Sequelize.literal('CURRENT_TIMESTAMP'),
        // 'updated_at': Sequelize.literal('CURRENT_TIMESTAMP')
    }], {});
  
  },

  async down (queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Settings', null, { truncate : true});
  }
};
