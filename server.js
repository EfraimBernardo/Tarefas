const express = require("express");
const pool = require("./db");
const app = express();

const PORT = 8000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
   res.sendFile(__dirname, + "index.html") 
});

app.post("/enviar", async (req, res) => {
    const { titulo, descricao } = req.body;

    try{
        const result = await pool.query(
            "INSERT INTO dados ( titulo, descricao ) VALUES ( $1, $2 ) RETURNING *",
            [ titulo, descricao ]
        );
        console.log("Nova Tarefa:", result.rows[0]);
        res.send("Dados recebidos com sucesso!");
    } catch(err){
        console.error("Erro:", err);
        res.status(500).send("Erro");
    }
});

// Rota para listar todos os contactos
app.get("/enviar", async (req, res) =>{
    try{
        const result = await pool.query("SELECT * FROM dados");
        res.json(result.rows);
    } catch(err){
        res.status(500).json({erro: err.message});
    }
});

app.delete("/enviar/:id", async (req,res) => {
    const { id } = req.params;

    try{
        await pool.query("DELETE FROM dados WHERE id = $1", [id]);
        res.json ({ mensagem: "Apagado com sucesso!" });
    } catch(err) {
        res.status(500).json({ erro: err.message });
    }
})

app.listen(PORT, () => {
   console.log(`Rodando em http://localhost:${PORT}`) 
});
