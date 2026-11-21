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
        <h1>Esqueci minha senha</h1>

        <p>
            Informe seu e-mail cadastrado para continuar.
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
export function novaSenha(email = "") {
    return render(`
        <h1>Atualizar senha</h1>

        <form method="POST" action="/alterar-senha">

            <input
                type="hidden"
                name="email"
                value="${escapeHTML(email)}"
            >

            <input
                type="password"
                name="nova_senha"
                placeholder="Nova senha"
                minlength="8"
                required
            >

            <input
                type="password"
                name="confirmar_senha"
                placeholder="Confirmar nova senha"
                minlength="8"
                required
            >

            <button type="submit">
                Atualizar senha
            </button>

        </form>
    `);
}
export function senhaAlterada() {
    return messagePage(
        "Senha alterada!",
        "Sua senha foi atualizada com sucesso.",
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
    valor = "",
    recomendadas = []
) {

    // Plantas encontradas na pesquisa comum
    const linhas = plantas.map(planta => `
        <tr>
            <td>${escapeHTML(planta.explorePlanta)}</td>
            <td>${escapeHTML(planta.explorePlantaReal)}</td>
            <td>${escapeHTML(planta.exploreTipo)}</td>
        </tr>
    `).join("");

    // Plantas recomendadas pelo questionário
    const linhasRecomendadas = recomendadas.map(planta => `
        <tr>
            <td>${escapeHTML(planta.explorePlanta)}</td>
            <td>${escapeHTML(planta.explorePlantaReal)}</td>
            <td>${escapeHTML(planta.exploreTipo)}</td>
            <td>${planta.pontuacao}/5</td>
        </tr>
    `).join("");

    return render(`
        <h1>Explore plantas</h1>

        <h2>Encontre sua próxima planta!</h2>

        <form action="/meujardim/explorar" method="POST">

            <select name="chave">

                <option value="explorePlantaReal"
                    ${chave === "explorePlantaReal" ? "selected" : ""}>
                    Nome real
                </option>

                <option value="explorePlanta"
                    ${chave === "explorePlanta" ? "selected" : ""}>
                    Nome popular
                </option>

                <option value="exploreTipo"
                    ${chave === "exploreTipo" ? "selected" : ""}>
                    Tipo
                </option>

            </select>

            <input
                type="text"
                name="valor"
                placeholder="Pesquisar planta..."
                value="${escapeHTML(valor)}"
            >

            <button type="submit">
                Pesquisar
            </button>

        </form>

        <hr>

        <h2>🌱 Descubra sua planta ideal!</h2>

        <p>
            Responda às perguntas para encontrarmos
            plantas que combinam com você.
        </p>

        <form
            action="/meujardim/pesquisa"
            method="POST"
        >

            <h3>1. Onde você pretende colocar sua planta?</h3>

            <label>
                <input type="radio" name="resposta1"
                    value="Dentro de casa" required>
                Dentro de casa
            </label>

            <br>

            <label>
                <input type="radio" name="resposta1"
                    value="No quintal ou jardim">
                No quintal ou jardim
            </label>

            <br>

            <label>
                <input type="radio" name="resposta1"
                    value="Na varanda">
                Na varanda
            </label>

            <hr>

            <h3>2. Como é a iluminação desse ambiente?</h3>

            <label>
                <input type="radio" name="resposta2"
                    value="Recebe sol direto" required>
                Recebe sol direto
            </label>

            <br>

            <label>
                <input type="radio" name="resposta2"
                    value="Recebe luz indireta">
                Recebe luz indireta
            </label>

            <br>

            <label>
                <input type="radio" name="resposta2"
                    value="Tem pouca luz natural">
                Tem pouca luz natural
            </label>

            <hr>

            <h3>3. Quanto tempo você pode dedicar à sua planta?</h3>

            <label>
                <input type="radio" name="resposta3"
                    value="Pouco tempo" required>
                Pouco tempo
            </label>

            <br>

            <label>
                <input type="radio" name="resposta3"
                    value="Alguns dias na semana">
                Alguns dias na semana
            </label>

            <br>

            <label>
                <input type="radio" name="resposta3"
                    value="Posso cuidar frequentemente">
                Posso cuidar frequentemente
            </label>

            <hr>

            <h3>4. O que você prefere?</h3>

            <label>
                <input type="radio" name="resposta4"
                    value="Plantas com flores" required>
                Plantas com flores
            </label>

            <br>

            <label>
                <input type="radio" name="resposta4"
                    value="Plantas com folhagens">
                Plantas com folhagens
            </label>

            <br>

            <label>
                <input type="radio" name="resposta4"
                    value="Plantas para temperos ou chás">
                Plantas para temperos ou chás
            </label>

            <br><br>

            <button type="submit">
                Enviar respostas
            </button>

        </form>

        <hr>

        <h2>🌿 Suas plantas recomendadas</h2>

        <p>
            Estas plantas foram selecionadas de acordo
            com suas respostas no questionário.
        </p>

        <table border="1" cellpadding="6">

            <thead>
                <tr>
                    <th>Nome popular</th>
                    <th>Nome científico</th>
                    <th>Tipo</th>
                    <th>Compatibilidade</th>
                </tr>
            </thead>

            <tbody>
                ${
                    linhasRecomendadas ||
                    `<tr>
                        <td colspan="4">
                            ${
                                recomendadas.length === 0
                                ? "Nenhuma recomendação disponível. Responda ao questionário e confira se as plantas estão cadastradas corretamente."
                                : "Nenhuma planta encontrada."
                            }
                        </td>
                    </tr>`
                }
            </tbody>

        </table>

        <hr>

        <h2>🌳 Todas as plantas disponíveis</h2>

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

    `, "Explore - GardenHub");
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
                    <h2>${escapeHTML(post.autor)}</h2>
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
            ${link("/login", "Sair da conta")}
        </p>

    `, "Administração - GardenHub");
}


export function dashboard(
    dados,
    usuariosEncontrados = [],
    termo = ""
) {

    // Indicadores do sistema
    const indicadores = [
        {
            nome: "Usuários",
            valor: Number(dados.usuarios) || 0,
            icone: "👥",
            classe: "usuarios"
        },
        {
            nome: "Plantas",
            valor: Number(dados.plantas) || 0,
            icone: "🌱",
            classe: "plantas"
        },
        {
            nome: "Publicações",
            valor: Number(dados.posts) || 0,
            icone: "📝",
            classe: "posts"
        },
        {
            nome: "Comentários",
            valor: Number(dados.comentarios) || 0,
            icone: "💬",
            classe: "comentarios"
        },
        {
            nome: "Curtidas",
            valor: Number(dados.curtidas) || 0,
            icone: "❤️",
            classe: "curtidas"
        }
    ];

    // Maior valor para calcular as barras
    const maiorValor = Math.max(
        ...indicadores.map(item => item.valor),
        1
    );

    // Criar cards
    const cards = indicadores.map(item => `
        <article class="dashboard-card ${item.classe}">

            <div class="card-topo">
                <span>${item.nome}</span>
                <span class="card-icone">${item.icone}</span>
            </div>

            <strong>
                ${item.valor.toLocaleString("pt-BR")}
            </strong>

            <small>Total cadastrado</small>

        </article>
    `).join("");

    // Criar gráfico de indicadores
    const grafico = indicadores.map(item => {

        const porcentagem =
            (item.valor / maiorValor) * 100;

        return `
            <div class="grafico-item">

                <div class="grafico-info">
                    <span>${item.icone} ${item.nome}</span>

                    <strong>
                        ${item.valor.toLocaleString("pt-BR")}
                    </strong>
                </div>

                <div class="grafico-fundo">

                    <div
                        class="grafico-barra ${item.classe}"
                        style="width: ${porcentagem}%"
                    ></div>

                </div>

            </div>
        `;

    }).join("");

    // Criar tabela de usuários encontrados
    const linhas = usuariosEncontrados.map(usuario => `
        <tr>

            <td>${escapeHTML(usuario.id)}</td>

            <td>${escapeHTML(usuario.nome)}</td>

            <td>${escapeHTML(usuario.email)}</td>

            <td>
                ${
                    Number(usuario.admin) === 1
                        ? '<span class="admin-sim">Administrador</span>'
                        : '<span class="admin-nao">Usuário</span>'
                }
            </td>

        </tr>
    `).join("");

    return render(`

        <main class="dashboard-container">

            <header class="dashboard-header">

                <div>
                    <span class="dashboard-subtitulo">
                        GARDENHUB / ADMINISTRAÇÃO
                    </span>

                    <h1>Dashboard</h1>

                    <p>
                        Acompanhe os dados e a atividade
                        da plataforma.
                    </p>
                </div>

                <a href="/admin" class="botao-voltar">
                    ← Voltar ao painel
                </a>

            </header>


            <!-- INDICADORES -->

            <section class="dashboard-secao">

                <div class="secao-titulo">

                    <h2>Visão geral</h2>

                    <p>
                        Resumo dos dados cadastrados no GardenHub.
                    </p>

                </div>

                <div class="dashboard-cards">

                    ${cards}

                </div>

            </section>


            <!-- GRÁFICO -->

            <section class="dashboard-secao">

                <div class="secao-titulo">

                    <h2>Estatísticas da plataforma</h2>

                    <p>
                        Comparação entre os indicadores do sistema.
                    </p>

                </div>

                <div class="dashboard-grafico">

                    ${grafico}

                </div>

            </section>


            <!-- PESQUISA DE USUÁRIOS -->

            <section class="dashboard-secao">

                <div class="secao-titulo">

                    <h2>Pesquisar usuários</h2>

                    <p>
                        Encontre usuários cadastrados pelo nome.
                    </p>

                </div>

                <form
                    method="GET"
                    action="/admin/dashboard"
                    class="dashboard-pesquisa"
                >

                    <input
                        type="text"
                        name="nome"
                        value="${escapeHTML(termo)}"
                        placeholder="Digite o nome do usuário..."
                    >

                    <button type="submit">
                        🔍 Pesquisar
                    </button>

                    <a href="/admin/dashboard">
                        Limpar
                    </a>

                </form>


                ${
                    termo
                        ? `

                            <div class="resultado-pesquisa">

                                <h3>
                                    Resultados da pesquisa
                                </h3>

                                <p>
                                    Pesquisa por:
                                    <strong>
                                        ${escapeHTML(termo)}
                                    </strong>
                                </p>

                                <div class="tabela-container">

                                    <table class="dashboard-tabela">

                                        <thead>
                                            <tr>
                                                <th>ID</th>
                                                <th>Nome</th>
                                                <th>E-mail</th>
                                                <th>Permissão</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            ${
                                                linhas ||
                                                `
                                                    <tr>
                                                        <td colspan="4">
                                                            Nenhum usuário encontrado.
                                                        </td>
                                                    </tr>
                                                `
                                            }

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        `
                        : ""
                }

            </section>

        </main>


        <style>

            .dashboard-container {
                max-width: 1200px;
                margin: 40px auto;
                padding: 25px;
                color: #263b30;
                font-family: Arial, sans-serif;
            }

            .dashboard-header {
                display: flex;
                justify-content: space-between;
                align-items: center;
                flex-wrap: wrap;
                gap: 20px;
                margin-bottom: 45px;
            }

            .dashboard-subtitulo {
                color: #6b9276;
                font-size: 12px;
                font-weight: bold;
                letter-spacing: 2px;
            }

            .dashboard-header h1 {
                font-size: 34px;
                margin: 12px 0;
            }

            .dashboard-header p,
            .secao-titulo p {
                color: #7a887f;
            }

            .botao-voltar {
                padding: 12px 20px;
                border: 1px solid #dce6de;
                border-radius: 8px;
                color: #42664c;
                text-decoration: none;
            }

            .dashboard-secao {
                margin-bottom: 40px;
            }

            .secao-titulo {
                margin-bottom: 20px;
            }

            .secao-titulo h2 {
                font-size: 21px;
                margin-bottom: 8px;
            }

            .dashboard-cards {
                display: grid;
                grid-template-columns:
                    repeat(auto-fit, minmax(180px, 1fr));
                gap: 18px;
            }

            .dashboard-card {
                background: #fff;
                border: 1px solid #e3eae4;
                border-radius: 12px;
                padding: 22px;
                display: flex;
                flex-direction: column;
                gap: 14px;
                box-shadow: 0 3px 12px rgba(0,0,0,0.03);
            }

            .card-topo {
                display: flex;
                justify-content: space-between;
                align-items: center;
                color: #728078;
                font-size: 14px;
            }

            .card-icone {
                font-size: 23px;
            }

            .dashboard-card strong {
                font-size: 30px;
                color: #315a3c;
            }

            .dashboard-card small {
                color: #9aa59d;
            }

            .dashboard-grafico {
                background: #fff;
                border: 1px solid #e3eae4;
                border-radius: 12px;
                padding: 25px;
            }

            .grafico-item {
                margin-bottom: 23px;
            }

            .grafico-item:last-child {
                margin-bottom: 0;
            }

            .grafico-info {
                display: flex;
                justify-content: space-between;
                margin-bottom: 9px;
                font-size: 14px;
            }

            .grafico-fundo {
                width: 100%;
                height: 12px;
                background: #edf1ed;
                border-radius: 20px;
                overflow: hidden;
            }

            .grafico-barra {
                height: 100%;
                border-radius: 20px;
                background: #79a985;
                min-width: 0;
            }

            .grafico-barra.plantas {
                background: #91b77d;
            }

            .grafico-barra.posts {
                background: #8ca8a0;
            }

            .grafico-barra.comentarios {
                background: #b3a28b;
            }

            .grafico-barra.curtidas {
                background: #c58c91;
            }

            .dashboard-pesquisa {
                display: flex;
                flex-wrap: wrap;
                gap: 10px;
                margin-bottom: 25px;
            }

            .dashboard-pesquisa input {
                flex: 1;
                min-width: 200px;
                padding: 13px;
                border: 1px solid #dce5dd;
                border-radius: 8px;
                outline: none;
            }

            .dashboard-pesquisa input:focus {
                border-color: #78a584;
            }

            .dashboard-pesquisa button {
                padding: 12px 20px;
                border: none;
                border-radius: 8px;
                background: #527e5e;
                color: white;
                cursor: pointer;
            }

            .dashboard-pesquisa a {
                padding: 12px 18px;
                border: 1px solid #dce5dd;
                border-radius: 8px;
                text-decoration: none;
                color: #527e5e;
            }

            .resultado-pesquisa {
                margin-top: 25px;
            }

            .resultado-pesquisa h3 {
                margin-bottom: 8px;
            }

            .resultado-pesquisa p {
                color: #78877d;
                margin-bottom: 18px;
            }

            .tabela-container {
                width: 100%;
                overflow-x: auto;
            }

            .dashboard-tabela {
                width: 100%;
                border-collapse: collapse;
                background: white;
                border: 1px solid #dce5dd;
            }

            .dashboard-tabela th,
            .dashboard-tabela td {
                padding: 14px;
                text-align: left;
                border: 1px solid #e3eae4;
            }

            .dashboard-tabela th {
                background: #f2f6f2;
                color: #45664d;
            }

            .admin-sim {
                color: #477d53;
                font-weight: bold;
            }

            .admin-nao {
                color: #7b8580;
            }

            @media (max-width: 600px) {

                .dashboard-container {
                    padding: 15px;
                }

                .dashboard-header h1 {
                    font-size: 27px;
                }

                .dashboard-pesquisa {
                    flex-direction: column;
                }

                .dashboard-pesquisa input,
                .dashboard-pesquisa button,
                .dashboard-pesquisa a {
                    width: 100%;
                    box-sizing: border-box;
                    text-align: center;
                }

            }

        </style>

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