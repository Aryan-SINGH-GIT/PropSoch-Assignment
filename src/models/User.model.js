const { DataTypes } = require('sequelize')
const db = require('../config/database')



const User = db.define('User', {

    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    },
    currency: {
        type: DataTypes.STRING,
        defaultValue: 'Rupees'
    },
    password: {
        type: DataTypes.STRING,
        defaultValue: null
    }
}, {
    timestamps: true
})

module.exports = User