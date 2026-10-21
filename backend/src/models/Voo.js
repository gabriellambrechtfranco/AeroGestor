const { DataTypes, Model } = require("sequelize");

class Voo extends Model {
  static iniciar(sequelize) {
    Voo.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        numero: {
          type: DataTypes.STRING(12),
          allowNull: false,
          unique: true,
        },
        aeroporto_origem_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        aeroporto_destino_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        aeronave_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        partida: {
          type: DataTypes.DATE,
          allowNull: false,
        },
        chegada: {
          type: DataTypes.DATE,
          allowNull: false,
        },
        preco: {
          type: DataTypes.DECIMAL(10, 2),
          allowNull: false,
          validate: {
            min: 0,
          },
        },
        status: {
          type: DataTypes.STRING(20),
          allowNull: false,
          defaultValue: "PROGRAMADO",
        },
      },
      {
        sequelize,
        modelName: "Voo",
        tableName: "voos",
      },
    );

    return Voo;
  }

  static associar(models) {
    Voo.belongsTo(models.Aeroporto, {
      as: "origem",
      foreignKey: "aeroporto_origem_id",
    });

    Voo.belongsTo(models.Aeroporto, {
      as: "destino",
      foreignKey: "aeroporto_destino_id",
    });

    Voo.belongsTo(models.Aeronave, {
      as: "aeronave",
      foreignKey: "aeronave_id",
    });

    Voo.hasMany(models.Reserva, {
      as: "reservas",
      foreignKey: "voo_id",
    });
  }
}

module.exports = Voo;
