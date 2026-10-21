const { DataTypes, Model } = require("sequelize");

class Aeroporto extends Model {
  static iniciar(sequelize) {
    Aeroporto.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        codigo: {
          type: DataTypes.STRING(3),
          allowNull: false,
          unique: true,
          validate: {
            len: [3, 3],
          },
        },
        nome: {
          type: DataTypes.STRING(120),
          allowNull: false,
        },
        cidade: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        pais: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
      },
      {
        sequelize,
        modelName: "Aeroporto",
        tableName: "aeroportos",
      },
    );

    return Aeroporto;
  }

  static associar(models) {
    Aeroporto.hasMany(models.Voo, {
      as: "voosComoOrigem",
      foreignKey: "aeroporto_origem_id",
    });

    Aeroporto.hasMany(models.Voo, {
      as: "voosComoDestino",
      foreignKey: "aeroporto_destino_id",
    });
  }
}

module.exports = Aeroporto;
