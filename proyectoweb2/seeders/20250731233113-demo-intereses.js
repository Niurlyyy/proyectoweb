'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('SuscriptorInteres', [
      { interesId: 1, suscriptorId: 1, createdAt: now, updatedAt: now },
      { interesId: 2, suscriptorId: 1, createdAt: now, updatedAt: now },
      { interesId: 3, suscriptorId: 1, createdAt: now, updatedAt: now },
      { interesId: 4, suscriptorId: 2, createdAt: now, updatedAt: now },
      { interesId: 5, suscriptorId: 2, createdAt: now, updatedAt: now },
      { interesId: 6, suscriptorId: 2, createdAt: now, updatedAt: now },
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('SuscriptorInteres', null, {});
  }
};
