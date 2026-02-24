const { DataTypes } = require('sequelize')
const { sequelize } = require('../utils/db')

const parfiumSchema = sequelize.define(
    'parfium',
    {
        title: {
            type: DataTypes.STRING,
            allowNull: false,
        }, description: {
            type: DataTypes.STRING,
            allowNull: false,
        }, complated: {
            type: DataTypes.BOOLEAN,
            defaultValue: false,
        }, priority: {
            type: DataTypes.ENUM('low', 'medium', 'high'),
            allowNull: false,
        },
        dueDate: {
            type: DataTypes.DATE,
            allowNull: true,
        }

    }, {
    timestamps: true,
    tableName: 'parfium'
}
);

module.exports = { parfiumSchema }