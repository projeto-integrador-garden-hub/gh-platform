import http, { request } from "http";
import {routes} from "./routes/routes.js"
import {pool} from "./database/db.js"

const servidor = http.createServer((requisicao, resposta) => {
    console.log(requisicao.method, requisicao.url); 
    routes(requisicao, resposta)
});

servidor.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
});