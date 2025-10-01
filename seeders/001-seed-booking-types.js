import bookingTypes from '../seed-data/booking-types.js';

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query('SET FOREIGN_KEY_CHECKS = 0;');
    await queryInterface.sequelize.query(
      'TRUNCATE TABLE `t_ams_booking_types`;'
    );
    await queryInterface.sequelize.query('SET FOREIGN_KEY_CHECKS = 1;');
    await queryInterface.bulkInsert('t_ams_booking_types', bookingTypes, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('t_ams_booking_types', null, {});
  },
};
