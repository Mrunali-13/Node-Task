'use strict';

module.exports = (sequelize, DataTypes) => {
  const Department = sequelize.define(
    'Department',
    {
      name: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.STRING }
    },
    {
      tableName: 'Departments',
      freezeTableName: true,
      timestamps: true
    }
  );

  return Department;
};
