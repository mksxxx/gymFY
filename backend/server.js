// ===============================
// Configuração inicial
// ===============================
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const { Pool } = require("pg");

console.log(process.env.DATABASE_URL);

// ===============================
// Inicializar app
// ===============================
const app = express();
app.use(cors());
app.use(express.json());

// Porta do .env
const PORT = process.env.PORT || 3001;

// ===============================
// Conexão com banco PostgreSQL
// ===============================
const db = new Pool({
  connectionString: process.env.DATABASE_URL
});

db.connect()
  .then(() => console.log("Conexão com PostgreSQL funcionando!"))
  .catch(err => console.log("Erro ao conectar no PostgreSQL:", err));


// ===============================
// Rotas
// ===============================

// Buscar alunos
app.get("/alunos", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM alunos");
    res.json(result.rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});


// Login com bcrypt + JWT
app.post("/login", async (req, res) => {
  const { email, senha } = req.body;

  try {
    const result = await db.query(
      `SELECT * FROM usuarios WHERE email = $1`,
      [email]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: "Email ou senha incorretos" });
    }

    const user = result.rows[0];

    // Comparar senha com hash
    const senhaCorreta = await bcrypt.compare(senha, user.senha);

    if (!senhaCorreta) {
      return res.status(401).json({ error: "Email ou senha incorretos" });
    }

    // Criar token JWT
    const token = jwt.sign(
      { id: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    res.json({
      message: "Login realizado com sucesso",
      token,
      user: {
        id: user.id,
        nome: user.nome,
        email: user.email
      }
    });

  } catch (error) {
    console.log("Erro no login:", error);
    res.status(500).json({ error: error.message });
  }
});


// Cadastro com senha criptografada
app.post("/register", async (req, res) => {
  const { nome, email, senha } = req.body;

  try {
    const senhaHash = await bcrypt.hash(senha, 10);

    await db.query(
      `INSERT INTO usuarios (nome, email, senha) VALUES ($1, $2, $3)`,
      [nome, email, senhaHash]
    );

    res.json({ message: "Usuário criado com sucesso" });
  } catch (error) {
    console.log("Erro no cadastro:", error);
    res.status(500).json({ error: error.message });
  }
});

// ===============================
// Iniciar servidor
// ===============================
app.listen(PORT, () =>
  console.log(`Backend rodando na porta: ${PORT}`)
);
