const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Case = sequelize.define('Case', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    title: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    status: { 
        type: DataTypes.ENUM(
          'Pending',
          'Accepted',
          'Submitted_to_Court',
          'Scheduled',
          'Closed'
        ), 
        defaultValue: 'Pending'
    },
    client_id: { type: DataTypes.INTEGER, allowNull: false },
    lawyer_id: { type: DataTypes.INTEGER },
    judge_id: { type: DataTypes.INTEGER }
}, {
    tableName: 'cases',
    timestamps: true,
    underscored: true
});

module.exports = Case;
