const { DataTypes } = require('sequelize')
const db = require('../config/database')


const ExpenseMember = db.define('ExpenseMember', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    share_amount: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    }
}, {
    timestamps: true
})

module.exports = ExpenseMember