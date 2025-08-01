'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class SuscriptorInteres extends Model {
    static associate(models) {
      // Relación intermedia, no necesita más
    }
  }
  SuscriptorInteres.init({
    interesId: DataTypes.INTEGER,
    suscriptorId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'SuscriptorInteres',
  });
  return SuscriptorInteres;
};
