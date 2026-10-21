const { DataTypes, Model } = require("sequelize");

class Aeronave extends Model {
  static iniciar(sequelize) {
    Aeronave.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        prefixo: {
          type: DataTypes.STRING(10),
          allowNull: false,
          unique: true,
        },
        fabricante: {
          type: DataTypes.STRING(80),
          allowNull: false,
        },
        modelo: {
          type: DataTypes.STRING(80),
          allowNull: false,
        },
        capacidade: {
          type: DataTypes.INTEGER,
          allowNull: false,
          validate: {
            min: 1,
          },
        },
      },
      {
        sequelize,
        modelName: "Aeronave",
        tableName: "aeronaves",
      },
    );

    return Aeronave;
  }

  static associar(models) {
    Aeronave.hasMany(models.Voo, {
      as: "voos",
      foreignKey: "aeronave_id",
    });
  }
}

module.exports = Aeronave;
