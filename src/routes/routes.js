export function routes(requisicao, resposta){
    if (requisicao.url === '/'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Seja bem vindo (sem login)</h1>')
        return
    }
    if (requisicao.url === '/login'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>Faça seu login</h1>')
        return
    }
    if (requisicao.url === '/cadastro'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>Crie sua primeira conta</h1>')
        return
    }
    if (requisicao.url === '/esqueciminhasenha'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>Esqueceu sua senha - Faça uma nova</h1>')
        return
    }
    if (requisicao.url === '/home'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Seja bem vindo (com login)</h1>')
        return
    }
    if (requisicao.url === '/meujardim'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>Explore - Seu Jardim</h1>')
    }

//Análisar o que complementar

    if(requisicao.url === '/meujardim/explore'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Procure sua próxim planta</h1>')
        return
        //Parametros para procuar plantas por = nome; tipo; 
    }
    if (requisicao.url === '/meujardim/suasplantas'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Suas plantas </h1>')
        return
        //Parametros para procuar plantas por = nome; tipo; saúde; apelido. 
    }
    if (requisicao.url === '/admin'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>Admin</h1>')
        return
        // Apenas admin (pessoa com acesso) pode acessar
        //Rotas para = usuarios (atualizar, deletar, denuncias); feed (apagar por = denuncias (conteudo ofensivo, indesejado, não tem haver com a platafora)); plantas (atualizar, deletar), dashboard (grafico de desempenho)
    }

 //Análisar o que complementar

    if (requisicao.url === '/feed'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Feed)</h1>')
        return
    }
    if(requisicao.url === '/perfil'){
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end('<h1>GardenHub - Página de perfil</h1>')
        return
    }
    resposta.writeHead(404, {"content-type": "text/html"})
    resposta.end('<h1>Erro 404 - voltar para o inicio</h1>')
}