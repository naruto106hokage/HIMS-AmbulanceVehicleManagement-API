// seeders/20250625124500-seed-vehicle-types.js
import vehicleTypes from '../seed-data/vehicle-types.js';

export default {
  async up(queryInterface, Sequelize) {
    await queryInterface.sequelize.query('SET FOREIGN_KEY_CHECKS = 0;');
    await queryInterface.sequelize.query(
      'TRUNCATE TABLE `t_ams_vehicle_types`;'
    );
    await queryInterface.sequelize.query('SET FOREIGN_KEY_CHECKS = 1;');

    await queryInterface.bulkInsert('t_ams_vehicle_types', vehicleTypes, {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('t_ams_vehicle_types', null, {});
  },
};
