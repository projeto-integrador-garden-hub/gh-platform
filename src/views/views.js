function escapeHTML(value) {
    return String(value ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function render(content, title = "GardenHub") {
    return `<!DOCTYPE html>
<html lang="pt-br">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHTML(title)}</title>
</head>
<body>
    ${content}
</body>
</html>`;
}

function link(href, label) {
    return `<a href="${href}">${label}</a>`;
}

function logoutButton() {
    return `
        <form method="POST" action="/logout">
            <button type="submit">Sair</button>
        </form>
    `;
}

export function home() {
    return render(`
        <h1>GardenHub</h1>

        <p>
            Cuide das suas plantas e descubra novas espécies.
        </p>

        <a href="/login">
            <button type="button">Entrar</button>
        </a>

        <a href="/cadastro">
            <button type="button">Cadastrar</button>
        </a>
    `);
}

export function login() {
    return render(`
        <h1>Login</h1>

        <form method="POST" action="/login">

            <label>E-mail</label><br>

            <input
                type="email"
                name="email"
                required
                autocomplete="email"
            >

            <br><br>

            <label>Senha</label><br>

            <input
                type="password"
                name="senha"
                required
                autocomplete="current-password"
            >

            <br><br>

            <button type="submit">
                Entrar
            </button>

        </form>

        <p>
            ${link("/esqueceu-senha", "Esqueceu a senha?")}
        </p>

        <p>
            ${link("/cadastro", "Criar conta")}
        </p>
    `, "Login - GardenHub");
}


export function cadastro() {
    return render(`
        <h1>Cadastro</h1>

        <form method="POST" action="/cadastro">

            <label>Nome</label><br>

            <input
                type="text"
                name="nome"
                maxlength="100"
                required
            >

            <br><br>

            <label>E-mail</label><br>

            <input
                type="email"
                name="email"
                maxlength="100"
                required
            >

            <br><br>

            <label>Senha (mínimo 6 caracteres)</label><br>

            <input
                type="password"
                name="senha"
                minlength="6"
                required
                autocomplete="new-password"
            >

            <br><br>

            <button type="submit">
                Criar conta
            </button>

        </form>

        <p>
            ${link("/login", "Já tenho uma conta")}
        </p>
    `, "Cadastro - GardenHub");
}


export function esqueceuSenha() {
    return render(`
        <h1>Recuperar senha</h1>

        <p>
            Informe seu e-mail. A recuperação segura depende
            da validação por um link enviado ao endereço cadastrado.
        </p>

        <form method="POST" action="/esqueceu-senha">

            <input
                type="email"
                name="email"
                placeholder="Seu e-mail"
                required
            >

            <button type="submit">
                Continuar
            </button>

        </form>

        <p>
            ${link("/login", "Voltar ao login")}
        </p>
    `);
}


export function senhaAlterada() {
    return messagePage(
        "Senha alterada!",
        "Sua senha foi atualizada.",
        "/login"
    );
}

export function homePage(usuario) {

    return render(`
        <h1>
            Olá, ${escapeHTML(usuario.nome)}!
        </h1>

        <nav>

            <p>
                ${link("/meujardim", "Meu Jardim")}
            </p>

            <p>
                ${link("/feed", "Feed")}
            </p>

            <p>
                ${link("/perfil", "Perfil")}
            </p>

            ${
                Number(usuario.admin) === 1
                    ? `
                        <p>
                            ${link("/admin", "Painel administrativo")}
                        </p>
                    `
                    : ""
            }

        </nav>

        ${logoutButton()}

    `, "Início - GardenHub");
}



export function meuJardim() {
    return render(`
        <h1>Meu Jardim</h1>

        <p>
            ${link("/meujardim/suasplantas", "Suas plantas")}
        </p>

        <p>
            ${link("/meujardim/explorar", "Explorar plantas")}
        </p>

        <p>
            ${link("/perfil", "Meu perfil")}
        </p>

        <p>
            ${link("/home", "Voltar para início")}
        </p>
    `);
}


export function suasPlantas(
    plantas,
    chave = "",
    valor = ""
) {

    const linhas = plantas.map(planta => `
        <tr>
            <td>${escapeHTML(planta.nomePlanta)}</td>
            <td>${escapeHTML(planta.apelidoPlanta)}</td>
            <td>${escapeHTML(planta.tipo)}</td>
            <td>${escapeHTML(planta.saude)}%</td>
        </tr>
    `).join("");

    return render(`
        <h1>Suas Plantas</h1>

        <h2>Adicionar planta</h2>

        <form method="POST" action="/meujardim/suasplantas">

            <input
                name="nomePlanta"
                placeholder="Nome da planta"
                maxlength="100"
                required
            >

            <input
                name="apelidoPlanta"
                placeholder="Apelido (opcional)"
                maxlength="100"
            >

            <input
                name="tipo"
                placeholder="Tipo: ornamental, medicinal..."
                maxlength="50"
                required
            >

            <label>Saúde</label>

            <input
                type="number"
                name="saude"
                min="0"
                max="100"
                value="100"
                required
            >

            <button type="submit">
                Adicionar planta
            </button>

        </form>

        <h2>Pesquisar plantas</h2>

        <form method="GET" action="/meujardim/suasplantas">

            <label>Pesquisar por:</label>

            <select name="chave">

                <option
                    value="nomePlanta"
                    ${chave === "nomePlanta" ? "selected" : ""}
                >
                    Nome
                </option>

                <option
                    value="apelidoPlanta"
                    ${chave === "apelidoPlanta" ? "selected" : ""}
                >
                    Apelido
                </option>

                <option
                    value="tipo"
                    ${chave === "tipo" ? "selected" : ""}
                >
                    Tipo
                </option>

                <option
                    value="saude"
                    ${chave === "saude" ? "selected" : ""}
                >
                    Saúde exata
                </option>

            </select>

            <input
                type="text"
                name="valor"
                value="${escapeHTML(valor)}"
                placeholder="Ex.: ornamental"
                required
            >

            <button type="submit">
                Pesquisar
            </button>

            <a href="/meujardim/suasplantas">
                <button type="button">
                    Limpar filtro
                </button>
            </a>

        </form>

        <h2>Plantas cadastradas</h2>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Nome</th>
                    <th>Apelido</th>
                    <th>Tipo</th>
                    <th>Saúde</th>
                </tr>
            </thead>

            <tbody>
                ${
                    linhas ||
                    `<tr>
                        <td colspan="4">
                            Nenhuma planta encontrada.
                        </td>
                    </tr>`
                }
            </tbody>

        </table>

        <p>
            ${link("/meujardim", "Voltar para Meu Jardim")}
        </p>

        <p>
            ${link("/home", "Início")}
        </p>

    `, "Suas Plantas - GardenHub");
}



export function explorar(
    plantas,
    chave = "",
    valor = ""
) {

    const linhas = plantas.map(planta => `
        <tr>
            <td>${escapeHTML(planta.explorePlanta)}</td>
            <td>${escapeHTML(planta.explorePlantaReal)}</td>
            <td>${escapeHTML(planta.exploreTipo)}</td>
        </tr>
    `).join("");

    return render(`
        <h1>Explore plantas</h1>

        <form method="GET" action="/meujardim/explorar">

            <label>Pesquisar por:</label>

            <select name="chave">

                <option
                    value="explorePlanta"
                    ${chave === "explorePlanta" ? "selected" : ""}
                >
                    Nome popular
                </option>

                <option
                    value="explorePlantaReal"
                    ${chave === "explorePlantaReal" ? "selected" : ""}
                >
                    Nome científico
                </option>

                <option
                    value="exploreTipo"
                    ${chave === "exploreTipo" ? "selected" : ""}
                >
                    Tipo
                </option>

            </select>

            <input
                name="valor"
                value="${escapeHTML(valor)}"
                placeholder="Ex.: medicinal"
                required
            >

            <button type="submit">
                Pesquisar
            </button>

            <a href="/meujardim/explorar">
                <button type="button">
                    Limpar filtro
                </button>
            </a>

        </form>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Nome popular</th>
                    <th>Nome científico</th>
                    <th>Tipo</th>
                </tr>
            </thead>

            <tbody>
                ${
                    linhas ||
                    `<tr>
                        <td colspan="3">
                            Nenhuma planta encontrada.
                        </td>
                    </tr>`
                }
            </tbody>

        </table>

        <p>
            ${link("/meujardim", "Voltar para Meu Jardim")}
        </p>

    `, "Explorar - GardenHub");
}


export function feed(posts) {

    const linhas = posts.map(post => `
        <tr>
            <td>${escapeHTML(post.nome)}</td>
            <td>${escapeHTML(post.descricao)}</td>
            <td>${escapeHTML(post.dataPost)}</td>
            <td>${escapeHTML(post.reposts)}</td>
            <td>${escapeHTML(post.curtidas)}</td>
            <td>${escapeHTML(post.comentarios)}</td>
        </tr>
    `).join("");

    return render(`
        <h1>Feed</h1>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Usuário</th>
                    <th>Descrição</th>
                    <th>Data</th>
                    <th>Reposts</th>
                    <th>Curtidas</th>
                    <th>Comentários</th>
                </tr>
            </thead>

            <tbody>
                ${
                    linhas ||
                    `<tr>
                        <td colspan="6">
                            Ainda não existem publicações.
                        </td>
                    </tr>`
                }
            </tbody>

        </table>

        <p>
            ${link("/home", "Voltar")}
        </p>

    `);
}

export function perfil(dados) {

    return render(`
        <h1>
            Perfil de ${escapeHTML(dados.nome)}
        </h1>

        <table border="1" cellpadding="6">

            <tr>
                <th>Plantas</th>
                <th>Posts</th>
                <th>Curtidas recebidas</th>
            </tr>

            <tr>
                <td>${escapeHTML(dados.totalPlantas)}</td>
                <td>${escapeHTML(dados.totalPosts)}</td>
                <td>${escapeHTML(dados.totalCurtidas)}</td>
            </tr>

        </table>

        <p>
            ${link("/perfil/configuracoes", "Configurações")}
        </p>

        <p>
            ${link("/home", "Voltar")}
        </p>

    `);
}


export function configuracoes(usuario) {

    return render(`
        <h1>Configurações</h1>

        <form method="POST" action="/perfil/configuracoes">

            <label>Novo nome</label><br>

            <input
                type="text"
                name="nome"
                value="${escapeHTML(usuario.nome)}"
                maxlength="100"
                required
            >

            <br><br>

            <label>
                Nova senha (deixe em branco para manter a atual)
            </label><br>

            
            <input
                type="password"
                name="senha"
                minlength="6"
                autocomplete="new-password"
            >
            
            <br><br>

            <label>
                Novo email (deixe em branco para manter o atual)
            </label><br>

            <input
                type="email"
                name="email"
                value="${escapeHTML(usuario.email)}"
                minlength="6"
                autocomplete="email"
            >


            <br><br>

            <button type="submit">
                Salvar alterações
            </button>

        </form>

        <p>
            ${link("/perfil", "Voltar ao perfil")}
        </p>

    `);
}


export function admin() {

    return render(`
        <h1>Painel Administrativo</h1>

        <p>
            ${link("/admin/dashboard", "Dashboard")}
        </p>

        <p>
            ${link("/admin/relatorio", "Relatórios")}
        </p>

        <p>
            ${link("/home", "Voltar")}
        </p>

    `, "Administração - GardenHub");
}

export function dashboard(
    dados,
    usuariosEncontrados = [],
    termo = ""
) {

    const linhas = usuariosEncontrados.map(usuario => `
        <tr>
            <td>${escapeHTML(usuario.id)}</td>
            <td>${escapeHTML(usuario.nome)}</td>
            <td>${escapeHTML(usuario.email)}</td>
            <td>${Number(usuario.admin) === 1 ? "Sim" : "Não"}</td>
        </tr>
    `).join("");

    return render(`
        <h1>Dashboard</h1>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Usuários</th>
                    <th>Plantas</th>
                    <th>Posts</th>
                    <th>Comentários</th>
                    <th>Curtidas</th>
                </tr>
            </thead>

            <tbody>
                <tr>
                    <td>${escapeHTML(dados.usuarios)}</td>
                    <td>${escapeHTML(dados.plantas)}</td>
                    <td>${escapeHTML(dados.posts)}</td>
                    <td>${escapeHTML(dados.comentarios)}</td>
                    <td>${escapeHTML(dados.curtidas)}</td>
                </tr>
            </tbody>

        </table>

        <h2>Pesquisar usuário pelo nome</h2>

        <form method="GET" action="/admin/dashboard">

            <input
                type="text"
                name="nome"
                value="${escapeHTML(termo)}"
                placeholder="Digite o nome do usuário"
            >

            <button type="submit">
                Pesquisar
            </button>

            <a href="/admin/dashboard">
                <button type="button">
                    Limpar
                </button>
            </a>

        </form>

        ${
            termo
                ? `
                    <h3>Resultado da pesquisa</h3>

                    <table border="1" cellpadding="6">

                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>E-mail</th>
                                <th>Administrador</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${
                                linhas ||
                                `<tr>
                                    <td colspan="4">
                                        Nenhum usuário encontrado.
                                    </td>
                                </tr>`
                            }
                        </tbody>

                    </table>
                `
                : ""
        }

        <p>
            ${link("/admin", "Voltar ao painel")}
        </p>

    `, "Dashboard - GardenHub");
}


export function relatorio(relatorios) {

    const linhas = relatorios.map(relatorio => `
        <tr>
            <td>${escapeHTML(relatorio.dataRelatorio)}</td>
            <td>${escapeHTML(relatorio.ocorrencia)}</td>
        </tr>
    `).join("");

    return render(`
        <h1>Relatórios</h1>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Data</th>
                    <th>Ocorrência</th>
                </tr>
            </thead>

            <tbody>
                ${
                    linhas ||
                    `<tr>
                        <td colspan="2">
                            Nenhum relatório encontrado.
                        </td>
                    </tr>`
                }
            </tbody>

        </table>

        <p>
            ${link("/admin", "Voltar")}
        </p>

    `);
}



export function messagePage(
    titulo,
    mensagem,
    voltar = "/"
) {

    return render(`
        <h1>${escapeHTML(titulo)}</h1>

        <p>
            ${escapeHTML(mensagem)}
        </p>

        <p>
            ${link(voltar, "Voltar")}
        </p>

    `, titulo);
}


export function errorPage(titulo, mensagem) {

    return render(`
        <h1>${escapeHTML(titulo)}</h1>

        <p>
            ${escapeHTML(mensagem)}
        </p>

        <p>
            ${link("/", "Ir para o início")}
        </p>

    `, titulo);
}


export function notFound() {

    return render(`
        <h1>404 - Página não encontrada</h1>

        <p>
            A página que você tentou acessar não existe.
        </p>

        <p>
            ${link("/", "Ir para o início")}
        </p>

    `, "404 - GardenHub");
}