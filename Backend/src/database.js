const Database = require('better-sqlite3');

const db = new Database('estoque.db');

// cria tabela automaticamente
db.prepare(`
   CREATE TABLE IF NOT EXISTS itens (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    quantidade INTEGER NOT NULL,
    unidade TEXT,
    marca TEXT,
    codigo TEXT UNIQUE,
    categoria TEXT,
    acabamento TEXT,
    referencia TEXT,
    base TEXT
)
`).run();

module.exports = db;

