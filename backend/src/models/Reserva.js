const { DataTypes, Model } = require("sequelize");

class Reserva extends Model {
  static iniciar(sequelize) {
    Reserva.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        codigo: {
          type: DataTypes.STRING(12),
          allowNull: false,
          unique: true,
        },
        voo_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        nome_passageiro: {
          type: DataTypes.STRING(120),
          allowNull: false,
        },
        documento_passageiro: {
          type: DataTypes.STRING(30),
          allowNull: false,
        },
        assento: {
          type: DataTypes.STRING(5),
          allowNull: false,
        },
        status: {
          type: DataTypes.STRING(20),
          allowNull: false,
          defaultValue: "CONFIRMADA",
        },
      },
      {
        sequelize,
        modelName: "Reserva",
        tableName: "reservas",
        indexes: [
          {
            unique: true,
            fields: ["voo_id", "assento"],
          },
          {
            unique: true,
            fields: ["voo_id", "documento_passageiro"],
          },
        ],
      },
    );

    return Reserva;
  }

  static associar(models) {
    Reserva.belongsTo(models.Voo, {
      as: "voo",
      foreignKey: "voo_id",
    });
  }
}

module.exports = Reserva;
