
import http from "http";
import dotenv from "dotenv";
import path from "path";
import { fileURLToPath } from "url";
import { readFile } from "fs/promises";
import { routes } from "./routes/routes.js";

dotenv.config();

const PORT = process.env.PORT || 3000;


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);


const PUBLIC_DIR = path.resolve(__dirname, "../public");


const tiposMime = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".ico": "image/x-icon"
};


async function servirArquivoEstatico(req, res) {

    if (req.method !== "GET" && req.method !== "HEAD") {
        return false;
    }

    const url = new URL(req.url, "http://localhost");
    const caminho = decodeURIComponent(url.pathname);


    const caminhosEstaticos = [
        "/assets/",
        "/styles/",
        "/pages/",
        "/index.html"
    ];

    const ehEstatico = caminhosEstaticos.some(
        prefixo => caminho.startsWith(prefixo)
    );

    if (!ehEstatico) {
        return false;
    }

    const arquivo = path.resolve(
        PUBLIC_DIR,
        "." + caminho
    );


    if (!arquivo.startsWith(PUBLIC_DIR + path.sep) &&
        arquivo !== path.join(PUBLIC_DIR, "index.html")) {

        res.writeHead(403);
        res.end("Acesso negado.");
        return true;
    }

    try {

        const conteudo = await readFile(arquivo);

        const extensao = path.extname(arquivo).toLowerCase();

        const tipo = tiposMime[extensao] || "application/octet-stream";

        res.writeHead(200, {
            "Content-Type": tipo
        });

        res.end(req.method === "HEAD" ? undefined : conteudo);

        return true;

    } catch (erro) {

        if (erro.code === "ENOENT") {
            res.writeHead(404);
            res.end("Arquivo não encontrado.");
            return true;
        }

        console.error("Erro ao carregar arquivo:", erro);

        res.writeHead(500);
        res.end("Erro interno do servidor.");

        return true;
    }
}


const servidor = http.createServer(async (requisicao, resposta) => {

    console.log(requisicao.method, requisicao.url);

    const arquivoEntregue = await servirArquivoEstatico(
        requisicao,
        resposta
    );

    if (arquivoEntregue) {
        return;
    }

    await routes(requisicao, resposta);

});

servidor.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
