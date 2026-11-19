function escapeHTML(valor) {
    return String(valor ?? "")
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

    // Percorre todas as plantas e monta a tabela
    const linhas = plantas.map(planta => {

        const descricaoCuidados =
    planta.descricaoCuidados ||
    "Nenhuma orientação disponível.";

        const saude = Number(planta.saude);

console.log("DADOS DA PLANTA:", planta);
console.log("VALOR DA SAÚDE:", planta.saude);
console.log("VALOR CONVERTIDO:", saude);

let classificacao = "Crítica";

if (saude >= 80) {
    classificacao = "Excelente";
} else if (saude >= 60) {
    classificacao = "Boa";
} else if (saude >= 40) {
    classificacao = "Regular";
}

console.log("CLASSIFICAÇÃO FINAL:", classificacao);

        return `
            <tr>
                <td>${escapeHTML(planta.nomePlanta)}</td>
                <td>${escapeHTML(planta.apelidoPlanta)}</td>
                <td>${escapeHTML(planta.tipo)}</td>
                <td>${saude}%</td>
                <td>${classificacao}</td>
                <td>
        <details>
        <summary>Ver cuidados </summary>

        <p>
            ${escapeHTML(descricaoCuidados).replace(/\n/g, "<br>")}
            </p>
            </details>
        </td>
                <td>

    
<!-- BOTÃO REGAR -->
<form action="/meujardim/suasplantas" method="POST">

    <input
        type="hidden"
        name="acao"
        value="cuidar"
    >

    <input
        type="hidden"
        name="planta_id"
        value="${planta.id}"
    >

    <input
        type="hidden"
        name="tipoEvento"
        value="Regar"
    >

    <button type="submit">
         Regar
    </button>

</form>


<!-- BOTÃO PODAR -->
<form action="/meujardim/suasplantas" method="POST">

    <input
        type="hidden"
        name="acao"
        value="cuidar"
    >

    <input
        type="hidden"
        name="planta_id"
        value="${planta.id}"
    >

    <input
        type="hidden"
        name="tipoEvento"
        value="Cortar"
    >

    <button type="submit">
         Podar
    </button>

</form>


</td>
            </tr>
        `;

    }).join("");

    return render(`
        <h1>Suas Plantas</h1>

        <h2>Adicionar planta</h2>

        <form method="POST" action="/meujardim/suasplantas">

            <h3>Informações da planta</h3>

            <input name="nomePlanta"
                placeholder="Nome da planta"
                maxlength="100"
                required>

            <input name="apelidoPlanta"
                placeholder="Apelido (opcional)"
                maxlength="100">

            <input name="tipo"
                placeholder="Tipo: ornamental, medicinal..."
                maxlength="50"
                required>

            <hr>

            <h2>Questionário de saúde da planta</h2>

            <p>
                Responda às perguntas para calcular
                automaticamente a saúde da sua planta.
            </p>

            <label>1. Como está a iluminação da planta?</label>
            <p>Iluminação: Cada planta tem seu gosto para iluminação, <br> mas boa parte prefere iluminação indireta forte (perto da janela),<br> sol forte e direto queima as plantas e na sombra total deixa ela sem crescer. <br> Exceção: Cactos, Suculenta e Majericão gostam de sol da manhã.</p>
            <select name="iluminacao" required>
                <option value="">Selecione uma opção</option>
                <option value="20">Recebe iluminação adequada</option>
                <option value="15">Recebe boa iluminação, mas poderia melhorar</option>
                <option value="10">Recebe pouca iluminação</option>
                <option value="5">Quase não recebe iluminação</option>
                <option value="0">Não recebe iluminação adequada</option>
            </select>

            <br><br>

            <label>2. Como está a frequência de rega?</label>
            <p>Rega: Cada planta tem seu tempo de rega específico, <br>Regra de ouro é: coloque o dedo na terra, se estiver seco 2 cm para baixo, depois você rega. <br> Planta afogada apodrece a raiz, lanta com sede fica murcha e com folha seca na ponta.</p>
            <select name="rega" required>
                <option value="">Selecione uma opção</option>
                <option value="20">Recebe água na quantidade adequada</option>
                <option value="15">Às vezes recebe água em excesso ou em falta</option>
                <option value="10">A rega é irregular</option>
                <option value="5">Frequentemente recebe água em excesso ou em falta</option>
                <option value="0">Está muito seca ou encharcada</option>
            </select>

            <br><br>

            <label>3. Como estão as folhas da planta?</label>
            <p>Estado das folhas: A folha é como se fosse o termômetro da planta, <br> onde, se a folha estiver verde, firme e brilhante indica que a mplanta está em perfeito estado,<br> Folha amarelada indica que ela está precisando de aguá ou tem um excesso de água<br> Marrom seca na ponta indica que a planta falta urgente de água ou sol forte, <br> Manchada indica presença de fungo ou queimadura</p>
            <select name="folhas" required>
                <option value="">Selecione uma opção</option>
                <option value="20">Verdes e saudáveis</option>
                <option value="15">Apresentam pequenas alterações</option>
                <option value="10">Algumas folhas estão amareladas</option>
                <option value="5">Muitas folhas estão secas ou amareladas</option>
                <option value="0">A maioria das folhas está deteriorada</option>
            </select>

            <br><br>

            <label>4. A planta apresenta sinais de pragas?</label>
            <p>Sinal de praga: São pequenos insetos e pragas que se alimentam das folhas das plantas Os mais comuns = <br> Pulgão (bicho verde); Cocholinha (pontinho branco que parece algodão); Ácaro (teia fina).</p>
            <select name="pragas" required>
                <option value="">Selecione uma opção</option>
                <option value="20">Não apresenta sinais de pragas</option>
                <option value="15">Apresenta pequenos sinais suspeitos</option>
                <option value="10">Existem alguns insetos ou manchas suspeitas</option>
                <option value="5">Apresenta infestação visível</option>
                <option value="0">Está bastante afetada por pragas</option>
            </select>

            <br><br>

            <label>5. Como está a condição do solo?</label>
            <p>Condição do solo: O solo para estar bom, tem que estar fofo, úmido na medida e bem drenado. <br>Recomendação: compre vaso com furo embaixo, pois, sem os furos, a água fica parada e apodrece tudo. <br>Terra muito compacta sufoca a raiz e terra muito seca não deixa a planta se hidratar.</p>
            <select name="solo" required>
                <option value="">Selecione uma opção</option>
                <option value="20">Solo saudável e bem drenado</option>
                <option value="15">Solo em boas condições, com pequenas alterações</option>
                <option value="10">Solo compactado ou com drenagem irregular</option>
                <option value="5">Solo muito seco ou encharcado</option>
                <option value="0">Solo em péssimas condições</option>
            </select>

            <br><br>

            <button type="submit">
                Cadastrar e calcular saúde
            </button>

        </form>

        <hr>

        <h2>Pesquisar plantas</h2>

        <form method="GET" action="/meujardim/suasplantas">

            <label>Pesquisar por:</label>

            <select name="chave">

                <option value="nomePlanta"
                    ${chave === "nomePlanta" ? "selected" : ""}>
                    Nome
                </option>

                <option value="apelidoPlanta"
                    ${chave === "apelidoPlanta" ? "selected" : ""}>
                    Apelido
                </option>

                <option value="tipo"
                    ${chave === "tipo" ? "selected" : ""}>
                    Tipo
                </option>

                <option value="saude"
                    ${chave === "saude" ? "selected" : ""}>
                    Saúde exata
                </option>

            </select>

            <input
                type="text"
                name="valor"
                value="${escapeHTML(valor)}"
                placeholder="Digite sua pesquisa"
                required
            >

            <button type="submit">Pesquisar</button>

            <a href="/meujardim/suasplantas">
                <button type="button">Limpar filtro</button>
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
                <th>Classificação</th>
                <th>Cuidados com a planta</th>
                <th>Ações</th>
            </tr>
        </thead>

            <tbody>
                ${
                    linhas ||
                    `<tr>
                        <td colspan="6">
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

        <form action="/meujardim/explorar" method="POST">

    <select name="chave">
        <option value="explorePlantaReal">
            Nome real
        </option>

        <option value="explorePlanta">
            Nome popular
        </option>

        <option value="exploreTipo">
            Tipo
        </option>
    </select>

    <input
        type="text"
        name="valor"
        placeholder="Pesquisar planta..."
    >

    <button type="submit">
        Pesquisar
    </button>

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



export function feed(posts = [], minhasPlantas = [], usuarioId = null) {

    // Opções de plantas para associar à publicação.
    const opcoesPlantas = minhasPlantas.map(planta => `
        <option value="${escapeHTML(planta.id)}">
            ${escapeHTML(planta.nomePlanta)}
        </option>
    `).join("");

    // Montagem das publicações.
    const publicacoes = posts.map(post => {

        const comentarios = (post.comentariosLista || []).map(comentario => `
            <li>
                <strong>${escapeHTML(comentario.nome)}:</strong>

                <p>${escapeHTML(comentario.texto)}</p>

                <small>
                    ${escapeHTML(comentario.dataComentario)}
                </small>

                ${Number(comentario.usuario_id) === Number(usuarioId) ? `
                    <form action="/feed/comentarios/excluir" method="POST">
                        <input
                            type="hidden"
                            name="comentario_id"
                            value="${escapeHTML(comentario.id)}"
                        >

                        <button type="submit">
                            Excluir comentário
                        </button>
                    </form>
                ` : ""}
            </li>
        `).join("");

        return `
            <article class="publicacao">

                <header>
                    <h2>${escapeHTML(post.nome)}</h2>
                </header>

                <div class="conteudo-publicacao">
                    <p>${escapeHTML(post.descricao)}</p>

                    ${post.nomePlanta ? `
                        <p>
                            <strong>Planta:</strong>
                            ${escapeHTML(post.nomePlanta)}
                        </p>
                    ` : ""}
                </div>

                <small>
                    Publicado em ${escapeHTML(post.dataPost)}
                </small>

                <div class="estatisticas">
                    <span>
                        ❤️ ${escapeHTML(post.totalCurtidas ?? 0)} curtidas
                    </span>

                    <span>
                        💬 ${escapeHTML(post.totalComentarios ?? 0)} comentários
                    </span>
                </div>

                <hr>

                <!-- BOTÃO CURTIR -->
                <form action="/feed/curtir" method="POST">
                    <input
                        type="hidden"
                        name="post_id"
                        value="${escapeHTML(post.id)}"
                    >

                    <button type="submit">
                        ${Number(post.usuarioCurtiu) === 1
                            ? "❤️ Descurtir"
                            : "🤍 Curtir"}
                    </button>
                </form>

                <!-- ÁREA DE COMENTÁRIOS -->
                <section class="area-comentarios">

                    <h3>Comentar publicação</h3>

                    <form action="/feed/comentar" method="POST">

                        <input
                            type="hidden"
                            name="post_id"
                            value="${escapeHTML(post.id)}"
                        >

                        <textarea
                            name="texto"
                            maxlength="255"
                            placeholder="Escreva um comentário..."
                            required
                        ></textarea>

                        <button type="submit">
                            💬 Comentar
                        </button>

                    </form>

                </section>

                <!-- LISTA DE COMENTÁRIOS -->
                <section>

                    <h3>Comentários</h3>

                    <ul>
                        ${comentarios || `
                            <li>Nenhum comentário ainda.</li>
                        `}
                    </ul>

                </section>


                <!-- EXCLUIR PUBLICAÇÃO -->
                ${Number(post.usuario_id) === Number(usuarioId) ? `

                    <form
                        action="/feed/excluir"
                        method="POST"
                        onsubmit="return confirm('Deseja excluir esta publicação?')"
                    >

                        <input
                            type="hidden"
                            name="post_id"
                            value="${escapeHTML(post.id)}"
                        >

                        <button type="submit">
                            🗑️ Excluir publicação
                        </button>

                    </form>

                ` : ""}

            </article>

            <hr>

        `;

    }).join("");

    // Estrutura completa do Feed.
    return render(`

        <main class="feed">

            <h1>Feed do GardenHub</h1>

            <!-- CRIAR PUBLICAÇÃO -->
            <section class="criar-publicacao">

                <h2>Compartilhe com a comunidade</h2>

                <form
                    action="/feed/publicar"
                    method="POST"
                    class="form-publicacao"
                >

                    <label for="descricao">
                        O que está acontecendo com suas plantas?
                    </label>

                    <textarea
                        id="descricao"
                        name="descricao"
                        maxlength="255"
                        rows="4"
                        placeholder="Compartilhe suas experiências, dicas ou novidades..."
                        required
                    ></textarea>

                    <label for="planta_id">
                        Associar a uma planta (opcional)
                    </label>

                    <select id="planta_id" name="planta_id">

                        <option value="">
                            Nenhuma planta
                        </option>

                        ${opcoesPlantas}

                    </select>

                    <button type="submit" class="btn-criar-post">
                        + Criar post
                    </button>

                </form>

            </section>

            <hr>

            <!-- PUBLICAÇÕES -->
            <section class="lista-publicacoes">

                <h2>Publicações recentes</h2>

                ${publicacoes || `
                    <p>
                        Ainda não existem publicações.
                        Seja o primeiro a compartilhar!
                    </p>
                `}

            </section>

            <a href="/home">
                Voltar ao início
            </a>

        </main>

    `, "Feed - GardenHub");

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

        <form action="/perfil/configuracoes" method="POST">

    <input
        type="text"
        name="nome"
        value="${usuario.nome}"
        required
    >

    <input
        type="email"
        name="email"
        value="${usuario.email}"
    >

    <input
        type="password"
        name="senha"
        placeholder="Nova senha"
    >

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
            ${link("/admin/configuracoes", "Configurações")}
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



export function adminConfiguracoes({
    usuarios = [],
    posts = [],
    comentarios = [],
    plantas = []
} = {}) {

    return render(`

        <main class="admin-configuracoes">

            <header class="admin-header">

            
            <h1>Painel de Controle</h1>
            
            <h3>
            Gerencie usuários, publicações, comentários
            e plantas do GardenHub.
            </h3>
            
            </header>
            
            

            
            <section class="admin-secao">
            
            <h2>👥 Gerenciar Usuários</h2>
            
            <table>
            
            <thead>
            <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Ações</th>
            </tr>
            </thead>
            
            <tbody>
            
            ${usuarios.length > 0
                            ? usuarios.map(usuario => `
                                
                                <tr>
                                
                                <td>
                                ${escapeHTML(usuario.id)}
                                </td>
                                
                                <td>
                                ${escapeHTML(usuario.nome)}
                                </td>
                                
                                <td>
                                ${escapeHTML(usuario.email)}
                                    </td>
                                    
                                    <td>
                                    
                                    <!-- EDITAR USUÁRIO -->
                                    <form action="/admin/usuarios/editar"
                                    method="GET">
                                    
                                    <input
                                    type="hidden"
                                    name="id"
                                    value="${escapeHTML(usuario.id)}"
                                    >
                                    
                                    <button type="submit">
                                    ✏️ Editar
                                    </button>
                                    
                                    </form>
                                    
                                    <!-- EXCLUIR USUÁRIO -->
                                    <form action="/admin/usuarios/excluir"
                                    method="POST"
                                    onsubmit="return confirm('Deseja excluir este usuário?')">
                                    
                                    <input
                                    type="hidden"
                                    name="id"
                                    value="${escapeHTML(usuario.id)}"
                                    >
                                    
                                    <button type="submit">
                                    🗑️ Excluir
                                    </button>
                                    
                                    </form>
                                    
                                    </td>
                                    
                                    </tr>
                                    
                                    `).join("")
                            : `
                            <tr>
                            <td colspan="4">
                            Nenhum usuário encontrado.
                            </td>
                            </tr>
                            `
                        }
                        
                        </tbody>
                        
                        </table>
                        
                        </section>
                        
                        

                        
                        <section class="admin-secao">
                        
                        <h2>📝 Gerenciar Publicações</h2>
                        
                        <table>
                        
                        <thead>
                        <tr>
                        <th>ID</th>
                        <th>Autor</th>
                        <th>Publicação</th>
                        <th>Ações</th>
                        </tr>
                        </thead>
                        
                        <tbody>
                        
                        ${posts.length > 0
                            ? posts.map(post => `
                                
                                <tr>
                                
                                <td>
                                ${escapeHTML(post.id)}
                                </td>
                                
                                <td>
                                ${escapeHTML(post.autor ?? "Usuário")}
                                </td>
                                
                                <td>
                                ${escapeHTML(post.conteudo ?? post.texto ?? "")}
                                </td>
                                
                                    <td>
                                    
                                        <!-- EDITAR PUBLICAÇÃO -->
                                        <form action="/admin/posts/editar"
                                        method="GET">
                                        
                                            <input
                                            type="hidden"
                                            name="id"
                                            value="${escapeHTML(post.id)}"
                                            >

                                            <button type="submit">
                                            ✏️ Editar
                                            </button>
                                            
                                            </form>
                                            
                                            <!-- EXCLUIR PUBLICAÇÃO -->
                                            <form action="/admin/posts/excluir"
                                            method="POST"
                                            onsubmit="return confirm('Deseja excluir esta publicação?')">
                                            
                                            <input
                                            type="hidden"
                                            name="id"
                                            value="${escapeHTML(post.id)}"
                                            >
                                            
                                            <button type="submit">
                                                🗑️ Excluir
                                                </button>
                                                
                                                </form>
                                                
                                                </td>
                                                
                                                </tr>
                                                
                                                `).join("")
                            : `
                            <tr>
                            <td colspan="4">
                            Nenhuma publicação encontrada.
                            </td>
                            </tr>
                            `
                        }
                        
                        </tbody>
                        
                        </table>
                        
                        </section>
                        
                        

                        
                        <section class="admin-secao">
                        
                        <h2>💬 Gerenciar Comentários</h2>
                        
                        <table>
                        
                        <thead>
                        <tr>
                        <th>ID</th>
                        <th>Usuário</th>
                        <th>Comentário</th>
                        <th>Ações</th>
                        </tr>
                        </thead>
                        
                        <tbody>
                        
                        ${comentarios.length > 0
                            ? comentarios.map(comentario => `
                                
                                <tr>
                                
                                <td>
                                ${escapeHTML(comentario.id)}
                                </td>
                                
                                <td>
                                ${escapeHTML(comentario.autor ?? comentario.nome ?? "Usuário")}
                                </td>
                                
                                <td>
                                ${escapeHTML(comentario.texto ?? comentario.conteudo ?? "")}
                                </td>
                                
                                <td>
                                
                                <!-- EDITAR COMENTÁRIO -->
                                <form action="/admin/comentarios/editar"
                                method="GET">
                                
                                <input
                                type="hidden"
                                name="id"
                                                value="${escapeHTML(comentario.id)}"
                                                >
                                                
                                                <button type="submit">
                                                ✏️ Editar
                                                </button>
                                                
                                                </form>
                                                
                                        <!-- EXCLUIR COMENTÁRIO -->
                                        <form action="/admin/comentarios/excluir"
                                              method="POST"
                                              onsubmit="return confirm('Deseja excluir este comentário?')">
                                              
                                              <input
                                              type="hidden"
                                              name="id"
                                              value="${escapeHTML(comentario.id)}"
                                              >
                                              
                                              <button type="submit">
                                              🗑️ Excluir
                                              </button>
                                              
                                              </form>
                                              
                                              </td>
                                              
                                              </tr>
                                              
                                              `).join("")
                            : `
                            <tr>
                            <td colspan="4">
                            Nenhum comentário encontrado.
                            </td>
                            </tr>
                            `
                        }
                        
                        </tbody>
                        
                        </table>
                        
                        </section>
                        
                        
                        <section class="admin-secao">
                        
                        <h2>🌱 Gerenciar Plantas</h2>
                        
                        <table>
                        
                        <thead>
                        <tr>
                        <th>ID</th>
                        <th>Nome</th>
                            <th>Apelido</th>
                            <th>Tipo</th>
                            <th>Ações</th>
                            </tr>
                            </thead>
                            
                            <tbody>
                            
                            ${plantas.length > 0
                            ? plantas.map(planta => `
                                
                                <tr>
                                
                                <td>
                                ${escapeHTML(planta.id)}
                                </td>
                                
                                <td>
                                ${escapeHTML(planta.nomePlanta)}
                                </td>
                                
                                <td>
                                ${escapeHTML(planta.apelidoPlanta ?? "-")}
                                </td>
                                
                                <td>
                                ${escapeHTML(planta.tipo)}
                                </td>
                                
                                <td>
                                
                                <form action="/admin/plantas/editar"
                                              method="GET">
                                              
                                              <input
                                              type="hidden"
                                              name="id"
                                              value="${escapeHTML(planta.id)}"
                                              >
                                              
                                              <button type="submit">
                                              ✏️ Editar
                                              </button>

                                              </form>
                                              
                                              <!-- EXCLUIR PLANTA -->
                                        <form action="/admin/plantas/excluir"
                                        method="POST"
                                              onsubmit="return confirm('Deseja excluir esta planta?')">
                                              
                                              <input
                                              type="hidden"
                                              name="id"
                                              value="${escapeHTML(planta.id)}"
                                              >
                                              
                                              <button type="submit">
                                              🗑️ Excluir
                                              </button>
                                              
                                              </form>
                                              
                                              </td>
                                              
                                              </tr>
                                              
                                              `).join("")
                            : `
                            <tr>
                            <td colspan="5">
                            Nenhuma planta encontrada.
                            </td>
                            </tr>
                            `
                        }
                        
                        </tbody>
                        
                        </table>
                        
                        </section>
                        
                        
                        </main>
                        <nav>
                            <a href="/admin">Voltar para página principal</a>
                        </nav>
                        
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