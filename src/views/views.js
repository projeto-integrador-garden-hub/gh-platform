function render(res, html) {

    res.writeHead(200, {
        "content-type": "text/html; charset=UTF-8"
    })

    res.end(html)

}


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

        <a href="/cadastro">
            Criar conta
        </a>
    `)

}



export function cadastro(res) {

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



export function homePage(res) {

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

        <a href="/admin">
            <button>Admin</button>
        </a>
    `)

}



export function meuJardim(res){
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
            <td>${post.donoPost}</td>
            <td>${post.hashtag}</td>
            <td>${post.descricao}</td>
            <td>${post.curtidas}</td>
        </tr>
    `).join("")

    render(res, `
        <h1>Feed</h1>

        <table border="1">

            <tr>
                <th>Usuário</th>
                <th>Hashtag</th>
                <th>Descrição</th>
                <th>Curtidas</th>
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

    render(res, `
        <h1>Perfil</h1>

        <table border="1">

            <tr>
                <th>Plantas</th>
                <th>Posts</th>
            </tr>

            <tr>
                <td>${dados.totalPlantas}</td>
                <td>${dados.totalPosts}</td>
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



export function dashboard(res, dados) {

    const linhas = dados.map(item => `
        <tr>
            <td>${item.totalUsers}</td>
            <td>${item.totalPlants}</td>
            <td>${item.totalPosts}</td>
        </tr>
    `).join("")

    render(res, `
        <h1>Dashboard</h1>

        <table border="1">

            <tr>
                <th>Usuários</th>
                <th>Plantas</th>
                <th>Posts</th>
            </tr>

            ${linhas}

        </table>

        <br>

        <a href="/admin">
            <button>Voltar</button>
        </a>
    `)

}


export function relatorio(res, dados) {

    const linhas = dados.map(rel => `
        <tr>
            <td>${rel.dataRelatorio}</td>
            <td>${rel.ocorrencia}</td>
        </tr>
    `).join("")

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


export function configuracoes(res) {

    render(res, `
        <h1>Configurações</h1>

        <form>

            <input
                type="text"
                placeholder="Novo nome"
            >

            <br><br>

            <input
                type="password"
                placeholder="Nova senha"
            >

            <br><br>

            <button>
                Salvar
            </button>

        </form>
    `)

}



export function notFound(res) {

    res.writeHead(404, {
        "content-type": "text/html"
    })

    res.end(`
        <h1>404</h1>

        <p>Página não encontrada.</p>

        <a href="/">
            <button>Ir para início</button>
        </a>
    `)

}