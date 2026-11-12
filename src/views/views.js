
//tenho que entender o do porque o html de login, cadastro e nova senha não estão aparecendo, mas o do home sim
export function home(res) {

    res.write(`

export function home(res) {

    render(res, `

        <h1>GardenHub</h1>

        <a href="/login">
            <button>Entrar</button>
        </a>

        <a href="/cadastro">
            <button>Cadastrar</button>
        </a>
    `)

}



export function login(res) {

    res.write(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Login</title>
        </head>
        <body>

            <h1>Login</h1>

            <form method="POST" action="/login">

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                >

                <br><br>

                <input
                    type="password"
                    name="senha"
                    placeholder="Senha"
                    required
                >

                <br><br>

                <button type="submit">Entrar</button>

            </form>

            <br>

            <a href="/esqueceu-senha">
                Esqueceu a senha?
            </a>

            <br>

            <a href="/cadastro">
                Criar conta
            </a>

        </body>
        </html>
    `);

export function login(res) {

    render(res, `
        <h1>Login</h1>

        <form method="POST" action="/login">

            <input
                type="email"
                name="email"
                placeholder="Email"
                required
            >

            <br><br>

            <input
                type="password"
                name="senha"
                placeholder="Senha"
                required
            >

            <br><br>

            <button type="submit">
                Entrar
            </button>

        </form>

        <br>

        <a href="/esqueceu-senha">
            Esqueceu a senha?
        </a>

        <a href="/cadastro">
            Criar conta
        </a>
    `)


}

export function cadastro(res) {


    res.write(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Cadastro</title>
        </head>
        <body>

            <h1>Cadastro</h1>

            <form method="POST" action="/cadastro">

                <input
                    type="text"
                    name="nome"
                    placeholder="Nome"
                    required
                >

                <br><br>

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    required
                >

                <br><br>

                <input
                    type="password"
                    name="senha"
                    placeholder="Senha"
                    required
                >

                <br><br>

                <button type="submit">Criar Conta</button>

            </form>

            <br>

            <a href="/login">Já tenho uma conta</a>

        </body>
        </html>
    `);
}



export function esqueceuSenha(res) {
    
    res.write(`

    render(res, `
        <h1>Cadastro</h1>

        <form method="POST" action="/cadastro">

            <input
                type="text"
                name="nome"
                placeholder="Nome"
                required
            >

            <br><br>

            <input
                type="email"
                name="email"
                placeholder="Email"
                required
            >

            <br><br>

            <input
                type="password"
                name="senha"
                placeholder="Senha"
                required
            >

            <br><br>

            <button type="submit">
                Criar Conta
            </button>

        </form>
    `)

}

export function esqueceuSenha(res) {

    render(res, `

        <h1>Esqueceu a Senha</h1>

        <form method="POST" action="/esqueceu-senha">

            <input
                type="email"
                name="email"
                placeholder="Email"
                required
            >

            <br><br>


            <br><br>

            <button type="submit">
                Continuar
            </button>

        </form>

        <br>

    `)

    



}

export function novaSenha(res) {


    res.write(`
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Nova Senha</title>
        </head>
        <body>

            <h1>Nova Senha</h1>

            <form method="POST" action="/nova-senha">

                <input
                    type="password"
                    name="novaSenha"
                    placeholder="Nova senha"
                    required
                >

                <br><br>

                <input
                    type="password"
                    name="confirmarSenha"
                    placeholder="Confirmar nova senha"
                    required
                >

                <br><br>

                <button type="submit">Alterar Senha</button>

            </form>

        </body>
        </html>
    `);
}


export function senhaAlterada(res) {

    res.write(`

    render(res, `
        <h1>Nova Senha</h1>

        <form method="POST" action="/nova-senha">

            <input
                type="password"
                name="novaSenha"
                placeholder="Nova senha"
                required
            >

            <br><br>

            <input
                type="password"
                name="confirmarSenha"
                placeholder="Confirmar nova senha"
                required
            >

            <br><br>

            <button type="submit">
                Alterar Senha
            </button>

        </form>

    `)
}

export function senhaAlterada(res) {

    render(res, `

        <h1>Senha alterada com sucesso!</h1>

        <p>
            Sua senha foi atualizada.
        </p>

        <br>

        <a href="/login">
            <button>
                Voltar para Login
            </button>
        </a>
    `)
}

export function homePage(res, usuario) {


    res.write(`

    render(res, `

        <h1>Homepage</h1>

        <a href="/meujardim">
            <button>Meu Jardim</button>
        </a>

        <a href="/feed">
            <button>Feed</button>
        </a>

        <a href="/perfil">
            <button>Perfil</button>
        </a>

        ${usuario.admin ? `
            <a href="/admin">
                <button>Admin</button>
            </a>
        ` : ""}
    `)
}

export function meuJardim(res){

    res.write(`

    render(res, `

            <h1>Meu jardim</h1>

        <a href="/meujardim/suasplantas">
            <button>Suas Plantas</button>
        </a>

        <a href="/meujardim/explorar">
            <button>Explorar</button>
        </a>

        <a href="/perfil">
            <button>Perfil</button>
        </a>
        `)
        
}

export function feed(res, posts) {

    const linhas = posts.map(post => `
        <tr>
            <td>${post.nome}</td>
            <td>${post.descricao}</td>
            <td>${post.dataPost}</td>
            <td>${post.reposts}</td>
        </tr>
    `).join("")


    res.write(`

    render(res, `

        <h1>Feed</h1>

        <table border="1">

            <tr>
                <th>Usuário</th>
                <th>Descrição</th>
                <th>Data</th>
                <th>Reposts</th>
            </tr>

            ${linhas}

        </table>

        <br>

        <a href="/home">
            <button>Voltar</button>
        </a>
    `)
}

export function perfil(res, dados) {


    res.write(`

    render(res, `

        <h1>Perfil</h1>

        <table border="1">

            <tr>
                <th>Plantas</th>
                <th>Posts</th>
                <th>Curtidas Recebidas</th>
            </tr>

            <tr>
                <td>${dados.totalPlantas}</td>
                <td>${dados.totalPosts}</td>
                <td>${dados.totalCurtidas || 0}</td>
            </tr>

        </table>

        <br>

        <a href="/perfil/configuracoes">
            <button>Configurações</button>
        </a>

        <a href="/home">
            <button>Voltar</button>
        </a>
    `)
}

export function admin(res) {


    res.write(`

    render(res, `

        <h1>Painel Administrativo</h1>

        <a href="/admin/dashboard">
            <button>Dashboard</button>
        </a>

        <a href="/admin/relatorio">
            <button>Relatórios</button>
        </a>

        <a href="/home">
            <button>Voltar</button>
        </a>
    `)

}

export function configuracoes(res) {


    res.write(`

    render(res, `

        <h1>Configurações</h1>

        <form method="POST" action="/perfil/configuracoes">

            <input
                type="text"
                name="nome"
                placeholder="Novo nome"
            >

            <br><br>

            <input
                type="password"
                name="senha"
                placeholder="Nova senha"
            >

            <br><br>

            <button type="submit">
                Salvar
            </button>

        </form>

        <br>

        <a href="/perfil">
            <button>Voltar</button>
        </a>
    `)
}

export function dashboard(res, dados) {


    res.write(`

    render(res, `

        <h1>Dashboard</h1>

        <form method="POST" action="/admin/dashboard">

            <button type="submit">
                Atualizar Dados
            </button>

            <label>Pesquisar por:</label>

            <select name="filtro">
                <option value="usuarios">Usuários</option>
                <option value="plantas">Plantas</option>
                <option value="posts">Posts</option>
                <option value="curtidas">Curtidas</option>
                <option value="comentarios">Comentários</option>
            </select>

            <input
                type="text"
                name="termo"
                placeholder="Digite o termo de pesquisa"
            >

            <button type="submit">
                Pesquisar
            </button>

        </form>

        <br>

        <table border="1">

            <tr>
                <th>Usuários</th>
                <th>Plantas</th>
                <th>Posts</th>
                <th>Curtidas</th>
                <th>Comentários</th>
            </tr>

            <tr>
                <td>${dados.usuarios}</td>
                <td>${dados.plantas}</td>
                <td>${dados.posts}</td>
                <td>${dados.curtidas}</td>
                <td>${dados.comentarios}</td>
            </tr>

        </table>

        <br>

        <a href="/admin">
            <button>Voltar</button>
        </a>

    `)
}

export function relatorio(res, relatorios) {

    const linhas = relatorios.map(rel => `
        <tr>
            <td>${rel.dataRelatorio}</td>
            <td>${rel.ocorrencia}</td>
        </tr>
    `).join("")


    res.write(`

    render(res, `

        <h1>Relatórios</h1>

        <table border="1">

            <tr>
                <th>Data</th>
                <th>Ocorrência</th>
            </tr>

            ${linhas}

        </table>

        <br>

        <a href="/admin">
            <button>Voltar</button>
        </a>

    `)
}

export function notFound(res) {


    res.end(`
        <h1>404</h1>

        <p>Página não encontrada.</p>

        <a href="/home">
            <button>Ir para início</button>
        </a>
    `)

}