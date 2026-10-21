"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("aeronaves", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      prefixo: {
        type: Sequelize.STRING(10),
        allowNull: false,
        unique: true,
      },
      fabricante: {
        type: Sequelize.STRING(80),
        allowNull: false,
      },
      modelo: {
        type: Sequelize.STRING(80),
        allowNull: false,
      },
      capacidade: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
      },
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("aeronaves");
  },
};
