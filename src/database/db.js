
import mysql from "mysql2/promise";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

// Localiza o arquivo db.js
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Localiza o .env na raiz do projeto
const caminhoEnv = path.resolve(__dirname, "../../.env");

// Carrega as variáveis de ambiente
const resultado = dotenv.config({
    path: caminhoEnv,
    override: true
});

if (resultado.error) {
    throw new Error(
        `Não foi possível carregar o arquivo .env: ${resultado.error.message}`
    );
}

// Verifica as variáveis obrigatórias
const DB_HOST = process.env.DB_HOST;
const DB_USER = process.env.DB_USER;
const DB_PASSWORD = process.env.DB_PASSWORD;
const DB_NAME = process.env.DB_NAME;
const DB_PORT = Number(process.env.DB_PORT || 3306);

console.log("========== CONFIGURAÇÃO MYSQL ==========");
console.log("Arquivo .env:", caminhoEnv);
console.log("Host:", DB_HOST);
console.log("Usuário:", DB_USER);
console.log("Senha carregada:", Boolean(DB_PASSWORD));
console.log("Banco:", DB_NAME);
console.log("Porta:", DB_PORT);
console.log("========================================");

if (!DB_USER || !DB_NAME || !DB_HOST) {
    throw new Error(
        "Configuração inválida: DB_USER, DB_NAME ou DB_HOST não encontrados no .env."
    );
}

// Cria conexão com MySQL
export const pool = mysql.createPool({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD || "",
    database: DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

