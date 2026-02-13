const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const User = sequelize.define('User', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false, unique: true },
    password: { type: DataTypes.STRING, allowNull: false },
    role: { 
        type: DataTypes.ENUM('Client', 'Lawyer', 'Judge'), 
        allowNull: false 
    },
    verification_id: { type: DataTypes.STRING, allowNull: true }
}, {
    timestamps: false // Set to true if you want Sequelize to handle createdAt/updatedAt
});

module.exports = User;