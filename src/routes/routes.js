import {pool} from "../database/db.js"

export async function routes(requisicao, resposta){
    const url = new URL(
        requisicao.url,
        `http://${requisicao.headers.host}`
    )


    const marco = url.searchParams.get('marco')
    const chave = url.searchParams.get('chave')
    const valor = url.searchParams.get('valor')


    if (requisicao.url === '/'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Página inicial</h1>
        <nav>
            <a href="/login"><button>Login</button></a>
            <a href="/cadastro"><button>Cadastre-se</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/login'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>login</h1>
        <input type="text" placeholder="Nome/Email">
        <input type="text" placeholder="Senha">
        <nav>
            <a href="/esqueciminhasenha">Esqueceu sua senha</a>
        </nav>
        <nav>
            <a href="/home"><button>Entrar</button></a>
        </nav>
        <nav>
            <a href="/cadastro">Não tem conta? Crie aqui</a>
        </nav>
        <nav>
            <a href="/admin"><button>Admin (Tô testando)</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/cadastro'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Cadastre-se</h1>
        <input type="text" placeholder="Nome">
        <input type="text" placeholder="Email">
        <input type="text" placeholder="Senha">
        <input type="text" placeholder="Confirmar senha">
        <a href="/home"><button>Entrar</button></a>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/esqueciminhasenha'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Esqueceu sua senha</h1>
        <h2>Informe sue email cadastrado</h2>
        <input type="text" placeholder="Email">

        <nav>
            <a href="/novasenha"><button>Continuar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/novasenha'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Nova senha</h1>
        <h2>Crie uma nova senha (não vai esquecer hein)</h2>
        <input type="text" placeholder="Nova senha">
        <input type="text" placeholder="Confirme a senha">

        <nav>
            <a href="/senhacriada"><button>Continuar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/senhacriada'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Nice guys!</h1>
        <h2>Sua nova senha foi criada</h2>

        <nav>
            <a href="/login"><button>Continuar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/home'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Homepage</h1>
        <nav>
            <a href="/meujardim"><button>Seu jardim</button></a>
            <a href="/meujardim/explore"><button>Explore</button></a>
            <a href="/feed"><button>Feed/Comunidade</button></a>
            <a href="/perfil"><button>Perfil</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/meujardim'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Meu jardim</h1>
        <nav>
            <a href="/meujardim/suasplantas"><button>Suas Plantas</button></a>
            <a href="/meujardim/explore"><button>Explore</button></a>
            <a href="/home"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }

//Análisar o que complementar (marco | chave e valor)

    if(requisicao.url === '/meujardim/explore'){
            const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Consulte as plantas mais famosas</h1>
        <input type="text" placeholder="Pesquisar">
        <button>Pesquisar</button>
        <nav>
            <a href="/home"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
        //Parametros para procuar plantas por = nome; tipo; 
    }
    if (requisicao.url === '/meujardim/suasplantas'){
        let sql = 'SELECT * FROM plantas'
    let params = []

    const filtrosPermitidos = [
        'nomePlanta',
        'apelidoPlanta',
        'tipo'
    ]

    if (
        chave &&
        valor &&
        filtrosPermitidos.includes(chave)
    ) {
        sql += ` WHERE ${chave} LIKE ?`
        params.push(`%${valor}%`)
    }

    const [rows] = await pool.query(sql, params)

    const lines = rows.map((pl) => `
        <tr>
            <td>${pl.id}</td>
            <td>${pl.nomePlanta}</td>
            <td>${pl.apelidoPlanta}</td>
            <td>${pl.tipo}</td>
        </tr>
    `).join("")

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Suas Plantas</title>
    </head>
    <body>

        <h1>Suas Plantas</h1>

        <form method="GET" action="/meujardim/suasplantas">

            <label>Pesquisar por:</label>

            <select name="chave">
                <option value="nomePlanta">Nome</option>
                <option value="apelidoPlanta">Apelido</option>
                <option value="tipo">Tipo</option>
            </select>

            <input
                type="text"
                name="valor"
                placeholder="Digite a pesquisa"
            >

            <button type="submit">
                Pesquisar
            </button>

        </form>

        <br>

        <table border="1">

            <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Apelido</th>
                <th>Tipo</th>
            </tr>

            ${lines}

        </table>

        <br>

        <nav>
            <a href="/home">
                <button>Voltar</button>
            </a>
        </nav>

    </body>
    </html>
    `

    resposta.writeHead(200, {
        "content-type": "text/html"
    })

    resposta.end(html)
    return
        //Parametros para procuar plantas por = nome; tipo; saúde; apelido. 
    }
    if (requisicao.url === '/admin'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Admin - Controle </h1>
        <nav>
            <a href="/home"><button>Home</button></a>
            <a href="/admin/plantas"><button>Plantas</button></a>
            <a href="/admin/usuarios"><button>Usuarios</button></a>
            <a href="/admin/dashboard"><button>Dashboard</button></a>
            <a href="/admin/relatorio"><button>Relatório</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
        // Apenas admin (pessoa com acesso) pode acessar
        //Rotas para = usuarios (atualizar, deletar, denuncias); feed (apagar por = denuncias (conteudo ofensivo, indesejado, não tem haver com a platafora)); plantas (atualizar, deletar), dashboard (grafico de desempenho)
    }
    if (requisicao.url === '/admin/dashboard'){
        let sql = 'SELECT * FROM dashboard'
    let params = []

    const filtros = {
        usuarios: [
            'usersAtivos',
            'totalUsers',
            'usersNovos'
        ],

        plantas: [
            'plantsVivas',
            'totalPlants',
            'plantsNovas'
        ],

        moderacao: [
            'denuncias',
            'bloqueios'
        ],

        comunidade: [
            'totalPosts',
            'totalComments'
        ]
    }

    if (
        marco &&
        chave &&
        valor &&
        filtros[marco] &&
        filtros[marco].includes(chave)
    ) {
        sql += ` WHERE ${chave} = ?`
        params.push(valor)
    }

    const [rows] = await pool.query(sql, params)

    const lines = rows.map((ad) => `
        <tr>
            <td>${ad.id}</td>
            <td>${ad.totalUsers}</td>
            <td>${ad.totalPlants}</td>
            <td>${ad.totalPosts}</td>
            <td>${ad.denuncias}</td>
            <td>${ad.bloqueios}</td>
            <td>${ad.plantsVivas}</td>
            <td>${ad.usersNovos}</td>
            <td>${ad.totalComments}</td>
            <td>${ad.usersAtivos}</td>
            <td>${ad.plantsNovas}</td>
        </tr>
    `).join("")

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Dashboard</title>
    </head>
    <body>

        <h1>Admin - Dashboard</h1>

        <form method="GET" action="/admin/dashboard">

            <label>Marco:</label>

            <select name="marco">
                <option value="usuarios">Usuários</option>
                <option value="plantas">Plantas</option>
                <option value="moderacao">Moderação</option>
                <option value="comunidade">Comunidade</option>
            </select>

            <label>Informação:</label>

            <select name="chave">

                <option value="usersAtivos">
                    Usuários Ativos
                </option>

                <option value="totalUsers">
                    Total Usuários
                </option>

                <option value="usersNovos">
                    Usuários Novos
                </option>

                <option value="plantsVivas">
                    Plantas Vivas
                </option>

                <option value="totalPlants">
                    Total Plantas
                </option>

                <option value="plantsNovas">
                    Plantas Novas
                </option>

                <option value="denuncias">
                    Denúncias
                </option>

                <option value="bloqueios">
                    Bloqueios
                </option>

                <option value="totalPosts">
                    Total de Posts
                </option>

                <option value="totalComments">
                    Total de Comentários
                </option>

            </select>

            <input
                type="number"
                name="valor"
                placeholder="Valor"
            >

            <button type="submit">
                Pesquisar
            </button>

        </form>

        <br>

        <table border="1">

            <tr>
                <th>ID</th>
                <th>Total de Usuários</th>
                <th>Total de Plantas</th>
                <th>Total de Posts</th>
                <th>Denúncias</th>
                <th>Bloqueios</th>
                <th>Plantas Vivas</th>
                <th>Usuários Novos</th>
                <th>Total Comentários</th>
                <th>Usuários Ativos</th>
                <th>Plantas Novas</th>
            </tr>

            ${lines}

        </table>

        <br>

        <nav>
            <a href="/admin">
                <button>Voltar</button>
            </a>
        </nav>

    </body>
    </html>
    `

    resposta.writeHead(200, {
        "content-type": "text/html"
    })

    resposta.end(html)
    return
        // Apenas admin (pessoa com acesso) pode acessar
        //Rotas para = usuarios (atualizar, deletar, denuncias); feed (apagar por = denuncias (conteudo ofensivo, indesejado, não tem haver com a platafora)); plantas (atualizar, deletar), dashboard (grafico de desempenho)
    }
    if(requisicao.url === '/admin/plantas'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Admin - Plantas </h1>
        <nav>
            <a href="/admin"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if(requisicao.url === '/admin/usuarios'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Admin - Usuários </h1>
        <nav>
            <a href="/admin"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if (requisicao.url === '/admin/relatorio'){
        const [rows] = await pool.query(' SELECT * FROM dashboard')
    
    
        const lines = rows.map((r) => /*html*/ `
        <tr>
            <td>${r.id}</td>
            <td>${r.dataRelatorio}</td>
            <td>${r.ocorrencia}</td>
        </tr>`).join("")

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Admin - relatório</h1>
        <table>
            <tr>
                <th>ID</th>
                <th>Data do relatório</th>
                <th>Texto</th>
            </tr>
            ${lines}
        </table>
        <button>Criar Relatório</button>
        <nav>
            <a href="/admin"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
        // Apenas admin (pessoa com acesso) pode acessar
        //Rotas para = usuarios (atualizar, deletar, denuncias); feed (apagar por = denuncias (conteudo ofensivo, indesejado, não tem haver com a platafora)); plantas (atualizar, deletar), dashboard (grafico de desempenho)
    }

 //Análisar o que complementar

    if (requisicao.url === '/feed'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Feed</h1>
        <input type="text" placeholder="Procurar post">
        <button>Criar post</button>
        <nav>
            <a href="/perfil"><button>Explore</button></a>
            <a href="/home"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if(requisicao.url === '/perfil'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Document</title>
    </head>
    <body>
        <h1>Perfil</h1>
        <nav>
            <a href="/meujardim/suasplantas"><button>Suas Plantas</button></a>
            <a href="/home"><button>Voltar</button></a>
        </nav>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    resposta.writeHead(404, {"content-type": "text/html"})
    resposta.end('<h1>Erro 404 - voltar para o inicio</h1>')
}