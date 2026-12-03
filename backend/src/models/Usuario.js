const { DataTypes, Model } = require("sequelize");

const TIPOS_DE_USUARIO = ["ADMIN", "COMUM"];

class Usuario extends Model {
  static iniciar(sequelize) {
    Usuario.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        nome: {
          type: DataTypes.STRING(120),
          allowNull: false,
        },
        email: {
          type: DataTypes.STRING(160),
          allowNull: false,
          unique: true,
          validate: {
            isEmail: { msg: "Informe um e-mail válido." },
          },
        },
        senha_hash: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        tipo: {
          type: DataTypes.STRING(20),
          allowNull: false,
          defaultValue: "COMUM",
          validate: {
            isIn: [TIPOS_DE_USUARIO],
          },
        },
      },
      {
        sequelize,
        modelName: "Usuario",
        tableName: "usuarios",
      },
    );

    return Usuario;
  }

  // Nunca devolve o hash da senha nas respostas da API.
  toJSON() {
    const { senha_hash, ...dados } = this.get();
    return dados;
  }
}

Usuario.TIPOS = TIPOS_DE_USUARIO;

module.exports = Usuario;
