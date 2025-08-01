'use strict';
const { Model } = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Interes extends Model {
    static associate(models) {
      Interes.belongsToMany(models.Suscriptor, {
        through: models.SuscriptorInteres,
        foreignKey: 'interesId',
        otherKey: 'suscriptorId'
      });
    }
  }
  Interes.init({
    descripcion: DataTypes.STRING
  }, {
    sequelize,
    modelName: 'Interes',
  });
  return Interes;
};
