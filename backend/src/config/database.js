require("dotenv").config();

const { Sequelize } = require("sequelize");
const obterDatabaseUrl = require("./database-url");

const sequelize = new Sequelize(obterDatabaseUrl(), {
  dialect: "postgres",
  dialectOptions: {
    ssl: true,
  },
  logging: false,
  pool: {
    max: 5,
    min: 0,
    acquire: 30000,
    idle: 10000,
  },
  define: {
    underscored: true,
    timestamps: true,
  },
});

module.exports = sequelize;
