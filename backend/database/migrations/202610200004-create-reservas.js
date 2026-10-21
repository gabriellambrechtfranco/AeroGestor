"use strict";

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable("reservas", {
      id: {
        type: Sequelize.INTEGER,
        autoIncrement: true,
        primaryKey: true,
        allowNull: false,
      },
      codigo: {
        type: Sequelize.STRING(12),
        allowNull: false,
        unique: true,
      },
      voo_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: "voos",
          key: "id",
        },
        onUpdate: "CASCADE",
        onDelete: "CASCADE",
      },
      nome_passageiro: {
        type: Sequelize.STRING(120),
        allowNull: false,
      },
      documento_passageiro: {
        type: Sequelize.STRING(30),
        allowNull: false,
      },
      assento: {
        type: Sequelize.STRING(5),
        allowNull: false,
      },
      status: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: "CONFIRMADA",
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

    await queryInterface.addConstraint("reservas", {
      fields: ["voo_id", "assento"],
      type: "unique",
      name: "reservas_voo_assento_unique",
    });

    await queryInterface.addConstraint("reservas", {
      fields: ["voo_id", "documento_passageiro"],
      type: "unique",
      name: "reservas_voo_documento_unique",
    });
  },

  async down(queryInterface) {
    await queryInterface.dropTable("reservas");
  },
};
