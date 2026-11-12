import http from "http";
import dotenv from "dotenv";
import { routes } from "./routes/routes.js";

dotenv.config();

const PORT = process.env.PORT || 3000;

const servidor = http.createServer((requisicao, resposta) => {
    console.log(requisicao.method, requisicao.url);

    routes(requisicao, resposta);
});

servidor.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});