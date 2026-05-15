const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Provincia = sequelize.define('Provincia', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    nombre: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    comunidad_autonoma: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    capital: {
        type: DataTypes.STRING,
        allowNull: false,
    },
    poblacion: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    superficie: {
        type: DataTypes.FLOAT,
        allowNull: false,
    },
}, {
    tableName: 'provincias',
    timestamps: false,
});

module.exports = Provincia;