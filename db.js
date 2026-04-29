const { Pool } = require("pg");

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "tarefas",
    port: 5432,
    password: "Programator123"
});

pool.connect()
    .then(() => console.log("Conectado ao banco"))
    .catch(err => console.error("Erro:", err));

module.exports = pool;