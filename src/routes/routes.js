import {pool} from "../database/db.js"

export async function routes(requisicao, resposta){
    const url = new URL(
        requisicao.url,
        `http://${requisicao.headers.host}`
    )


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

//Meu jardim (acho q tá completinho já)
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
    if(url.pathname=== '/meujardim/explore'){
        let sql = 'SELECT * FROM explorar'
    let params = []

    const filtrosPermitidos = [
        'explorePlantaReal',
        'explorePlanta',
        'exploreTipo'
    ]

    if (
        chave &&
        valor &&
        valor.trim() !== '' &&
        filtrosPermitidos.includes(chave)
    ) {
        sql += ` WHERE ${chave} LIKE ?`;
        params.push(`%${valor.trim()}%`);
    }

    const [rows] = await pool.query(sql, params)

    const lines = rows.map((ex) => `
        <tr>
            <td>${ex.explorePlanta}</td>
            <td>${ex.explorePlantaReal}</td>
            <td>${ex.exploreTipo}</td>
        </tr>
    `).join("")

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Explore</title>
    </head>
    <body>

        <h1>Procure sua próxima planta</h1>

        <form method="GET" action="/meujardim/explore">

            <label>Pesquisar por:</label>

            <select name="chave">
                <option value="explorePlanta">Nome popular</option>
                <option value="explorePlantaReal">Nome fictício</option>
                <option value="exploreTipo">Tipo</option>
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
                <th>Nome popular</th>
                <th>Nome fictício</th>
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
        <nav>
            <a href="/meujardim/explore">
                <button>Limpar filtro</button>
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
    }
    if (url.pathname === '/meujardim/suasplantas'){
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
        <nav>
            <a href="/meujardim/suasplantas">
                <button>Limpar filtro</button>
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

//Admin (acho q tá completinho já)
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
    if (url.pathname === '/admin/dashboard') {

        const filtrosPermitidos = {
            totalUsers: 'Total de usuários',
            totalPlants: 'Total de plantas',
            totalPosts: 'Total de posts',
            denuncias: 'Denúncias',
            bloqueios: 'Bloqueios',
            plantsVivas: 'Plantas vivas',
            usersNovos: 'Novos usuários',
            totalComments: 'Total de comentários',
            usersAtivos: 'Usuários ativos',
            plantsNovas: 'Novas plantas'
        };

        const chave = url.searchParams.get('chave');

        const campoSelecionado = filtrosPermitidos[chave];

        let sql = 'SELECT * FROM dashboard';

        if (campoSelecionado) {
            sql = `SELECT ${chave} FROM dashboard`;
        }

        const [rows] = await pool.query(sql);

        const cabecalho = campoSelecionado
            ? `<th>${campoSelecionado}</th>`
            : Object.values(filtrosPermitidos)
                .map(nome => `<th>${nome}</th>`)
                .join('');

        const linhas = rows.map((ad) => {

            if (campoSelecionado) {
                return `
                    <tr>
                        <td>${ad[chave]}</td>
                    </tr>
                `;
            }

            return `
                <tr>
                    ${Object.keys(filtrosPermitidos)
                        .map(campo => `<td>${ad[campo]}</td>`)
                        .join('')}
                </tr>
            `;

        }).join('');

        const html = /*html*/ `
        <!DOCTYPE html>
        <html lang="pt-br">

        <head>
            <meta charset="UTF-8">
            <title>Admin - Dashboard</title>
        </head>

        <body>

            <h1>Admin - Dashboard</h1>

            <form method="GET" action="/admin/dashboard">

                <label>Pesquisar por nome:</label>

                <input 
                    type="text"
                    name="chave"
                    placeholder="Ex: totalUsers"
                    value="${chave || ''}"
                    list="nomes"
                >

                <datalist id="nomes">
                    ${Object.keys(filtrosPermitidos)
                        .map(campo => `<option value="${campo}">`)
                        .join('')}
                </datalist>

                <button type="submit">Pesquisar</button>

            </form>

            <br>

            <table border="1">

                <tr>
                    ${cabecalho}
                </tr>

                ${linhas || `
                    <tr>
                        <td>Nenhum resultado encontrado.</td>
                    </tr>
                `}

            </table>

            <br>

            <a href="/admin"><button>Voltar</button></a>

            <br><br>

            <a href="/admin/dashboard"><button>Limpar filtro</button></a>

        </body>
        </html>
        `;

        resposta.writeHead(200, {
            'content-type': 'text/html; charset=UTF-8'
        });

        resposta.end(html);
        return;
    }
    if (url.pathname === '/admin/relatorio') {

        const filtrosPermitidos = {
            dataRelatorio: "Data do relatório",
            ocorrencia: "Texto da ocorrência"
        };

        const chave = url.searchParams.get('chave');

        const campoSelecionado = filtrosPermitidos[chave];

        let sql = 'SELECT * FROM relatorio';

        if (campoSelecionado) {
            sql = `SELECT ${chave} FROM relatorio`;
        }

        const [rows] = await pool.query(sql);

        const cabecalho = campoSelecionado
            ? `<th>${campoSelecionado}</th>`
            : Object.values(filtrosPermitidos)
                .map(nome => `<th>${nome}</th>`)
                .join('');

        const linhas = rows.map((ad) => {

            if (campoSelecionado) {
                return `
                    <tr>
                        <td>${ad[chave]}</td>
                    </tr>
                `;
            }

            return `
                <tr>
                    ${Object.keys(filtrosPermitidos)
                        .map(campo => `<td>${ad[campo]}</td>`)
                        .join('')}
                </tr>
            `;

        }).join('');

        const html = /*html*/ `
        <!DOCTYPE html>
        <html lang="pt-br">

        <head>
            <meta charset="UTF-8">
            <title>Admin - Relatório</title>
        </head>

        <body>

            <h1>Admin - Relatório</h1>

            <form method="GET" action="/admin/relatorio">

                <label>Pesquisar por nome:</label>

                <input 
                    type="text"
                    name="chave"
                    placeholder=""
                    value="${chave || ''}"
                    list="nomes"
                >

                <datalist id="nomes">
                    ${Object.keys(filtrosPermitidos)
                        .map(campo => `<option value="${campo}">`)
                        .join('')}
                </datalist>

                <button type="submit">Pesquisar</button>

            </form>

            <br>

            <table border="1">

                <tr>
                    ${cabecalho}
                </tr>

                ${linhas || `
                    <tr>
                        <td>Nenhum resultado encontrado.</td>
                    </tr>
                `}

            </table>

            <br>

            <a href="/admin"><button>Voltar</button></a>

            <br><br>

            <a href="/admin/relatorio"><button>Limpar filtro</button></a>

            <br><br>
            
            <input
                type="text"
                placeholder="Ocorrência"
            >
            <a><button>Criar nova ocorrência</button></a>

        </body>
        </html>
        `;

        resposta.writeHead(200, {
            'content-type': 'text/html; charset=UTF-8'
        });

        resposta.end(html);
        return;
    }
//Perfil
    if(requisicao.url === '/perfil'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Perfil</title>
    </head>
    <body>
        <h1>Perfil</h1>
        <table>
            <tr>
                <th>Plantas</th>
                <th>Posts</th>
                <th>Likes</th>
            </tr>
            <tr>
                <th>22</th>
                <th>4</th>
                <th>203</th>
            </tr>

        <nav>
            <a href="/meujardim/suasplantas"><button>Suas Plantas</button></a>
            <a href="/home"><button>Voltar</button></a>
            <a href="/perfil/configuracoes"><button>Configurações</button></a>
        </nav>
        </table>
        <section>
            <h2>Sobre mim</h2>
            <div>
                <p>Sou apaixonado por plantas e pela natureza. Comecei a cultivar no meu apartamento e hoje já tenho várias espécies que fazem parte da minha rotina. <br><br>Aqui no GardenHub compartilho minha jornada, troco experiências e aprendo sempre mais sobre esse universo tão incrível.</p>
            </div>
        </section>
        
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
        return
    }
    if(requisicao.url === '/perfil/configuracoes'){
        const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Perfil - Configurações</title>
    </head>
    <body>
        <h1>Perfil</h1>
        <input type="text" placeholder="Mudar nome">
        <input type="text" placeholder="Mudar senha">
        <button>Salvar alterações</button>
    </body>
    </html>`
        resposta.writeHead(200, {"content-type": "text/html"})
        resposta.end(html)
    }

//Feed
    if (url.pathname === '/feed') {

    const filtrosPermitidos = {
        donoPost: 'Dono do post',
        hashtag: 'Hashtag',
        dataPost: 'Data do post',
        curtidas: 'Curtidas',
        comentarios: 'Comentários',
        reposts: 'Reposts',
        planta_id: 'Id da Planta',
        descricao: 'Descrição'
    };

    const campo = url.searchParams.get('campo');
    const valor = url.searchParams.get('valor');

    let sql = 'SELECT * FROM posts';
    let parametros = [];

    if (campo && valor && filtrosPermitidos[campo]) {

        sql = `SELECT * FROM posts WHERE ${campo} LIKE ?`;

        parametros = [`%${valor}%`];
    }

    const [rows] = await pool.query(sql, parametros);

    const cabecalho = Object.values(filtrosPermitidos)
        .map(nome => `<th>${nome}</th>`)
        .join('');

    const linhas = rows.map(ad => {

        return `
            <tr>
                ${Object.keys(filtrosPermitidos)
                    .map(campo => `<td>${ad[campo] ?? ''}</td>`)
                    .join('')}
            </tr>
        `;

    }).join('');

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">

    <head>
        <meta charset="UTF-8">
        <title>Feed</title>
    </head>

    <body>

        <h1>Feed</h1>

        <form method="GET" action="/feed">

            <label>Pesquisar por:</label>

            <select name="campo">
                <option value="donoPost">Usuário</option>
                <option value="hashtag">Hashtag</option>
            </select>

            <input
                type="text"
                name="valor"
                placeholder="Digite sua pesquisa"
            >

            <button type="submit">Pesquisar</button>

        </form>

        <br>

        <table border="1">

            <tr>
                ${cabecalho}
            </tr>

            ${linhas || `
                <tr>
                    <td colspan="8">
                        Nenhum resultado encontrado.
                    </td>
                </tr>
            `}

        </table>

        <br>

        <a href="/admin"><button>Voltar</button></a>

        <br><br>

        <a href="/feed"><button>Limpar filtro</button></a>

    </body>
    </html>
    `;

    resposta.writeHead(200, {
        'content-type': 'text/html; charset=UTF-8'
    });

    resposta.end(html);
    return;
}
    resposta.writeHead(404, {"content-type": "text/html"})
    resposta.end('<h1>Erro 404 - voltar para o inicio</h1> <a href="/home"><button>Voltar para home</button></a>')
}
