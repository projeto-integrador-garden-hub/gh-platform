import http, { request } from "http";

const servidor = http.createServer((requisicao, resposta) => {
    console.log(requisicao.method, requisicao.url); 
    resposta.writeHead(200, {'Content-Type': 'text/plain'})
    resposta.end("Ola, voce");
});

servidor.listen(3000, () => {
    console.log("Servidor rodando em http://localhost:3000")
});