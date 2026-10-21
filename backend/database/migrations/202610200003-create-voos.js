"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("voos", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      numero: {
        type: Sequelize.STRING(12),
        allowNull: false,
        unique: true,
      },
      aeroporto_origem_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "aeroportos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      aeroporto_destino_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "aeroportos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      aeronave_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "aeronaves",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "RESTRICT",
      },
      partida: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      chegada: {
        type: Sequelize.DATE,
        allowNull: false,
      },
      preco: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false,
      },
      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "PROGRAMADO",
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
    await queryInterface.dropTable("voos");
  },
};
