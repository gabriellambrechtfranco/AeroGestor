require("dotenv").config();

const sequelize = require("../src/config/database");

async function verificarBanco() {
  const [tabelas] = await sequelize.query(`
    SELECT table_name
      FROM information_schema.tables
     WHERE table_schema = 'public'
       AND table_name IN ('aeroportos', 'aeronaves', 'voos', 'reservas', 'usuarios')
     ORDER BY table_name
  `);

  const [chavesEstrangeiras] = await sequelize.query(`
    SELECT COUNT(*)::integer AS total
      FROM information_schema.table_constraints
     WHERE constraint_schema = 'public'
       AND constraint_type = 'FOREIGN KEY'
       AND table_name IN ('voos', 'reservas')
  `);

  const [quantidades] = await sequelize.query(`
    SELECT 'aeroportos' AS tabela, COUNT(*)::integer AS total FROM aeroportos
    UNION ALL
    SELECT 'aeronaves', COUNT(*)::integer FROM aeronaves
    UNION ALL
    SELECT 'voos', COUNT(*)::integer FROM voos
    UNION ALL
    SELECT 'reservas', COUNT(*)::integer FROM reservas
    UNION ALL
    SELECT 'usuarios', COUNT(*)::integer FROM usuarios
    ORDER BY tabela
  `);

  console.log(`Tabelas: ${tabelas.map((item) => item.table_name).join(", ")}`);
  console.log(`Chaves estrangeiras: ${chavesEstrangeiras[0].total}`);
  console.log("Registros:");
  quantidades.forEach((item) => {
    console.log(`- ${item.tabela}: ${item.total}`);
  });
}

verificarBanco()
  .catch((erro) => {
    console.error(`Falha ao verificar o banco: ${erro.message}`);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
