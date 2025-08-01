'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    const now = new Date();
    await queryInterface.bulkInsert('Suscriptors', [
      {
        nombre: 'Juan Pérez',
        email: 'juan@example.com',
        fecha_registro: now,
        createdAt: now,
        updatedAt: now
      },
      {
        nombre: 'María López',
        email: 'maria@example.com',
        fecha_registro: now,
        createdAt: now,
        updatedAt: now
      }
    ], {});
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('Suscriptors', null, {});
  }
};
