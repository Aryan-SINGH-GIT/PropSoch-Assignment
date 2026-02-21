const mysql = require('mysql2')
const { Sequelize } = require('sequelize')
require('dotenv').config();

const db = new Sequelize({
    database: process.env.DB_NAME,
    username: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: process.env.NODE_ENV === 'development' ? console.log : false,
})

async function connectToDB() {
    try {
        await db.authenticate();
        console.log(`DB is connected`)
    } catch (error) {
        console.log(error)
    }
}

connectToDB()

module.exports = db