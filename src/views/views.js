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
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/landing.css">
        <script src="/pages/landing.js" defer></script>
        <section class="section-landing-top">
        <div class="div-navbar">
            <a href="/" class="a-logo-navbar">
                <img src="/assets/images/logo-branco.svg" alt="" class="logo-navbar">
            </a>
            <div class="div-a-navbar">
                <a href="/login" class="a-btn-entre-navbar">Entre</a>
                <a href="/cadastro" class="a-btn-cadastrar-navbar">Cadastre-se</a>
            </div>
        </div>
    </section>
    <section class="div-frase1-landing">
        <div class="div-frase">
            <h1>Talvez você <span class="fonte-destacada">conheça</span> a planta, <br>
            mas <span class="fonte-destacada">não saiba</span> o seu nome. </h1>
        </div>
        <div class="div-img-planta1">
            <img src="/assets/images/Jungle_Plant_4.svg" alt="">
        </div>
    </section>
    <div class="carrossel-plantas">
        <div class="div-rotacao-cards">
            <div class="class-card">
                <img src="/assets/images/jiboia.png" alt="" class="img-card-plantas">
                <p class="p-card-plantas">Jiboia</p>
            </div>
            <div class="class-card" id="card2">
                <img src="/assets/images/jiboia.png" alt=""class="img-card-plantas">
                <p class="p-card-plantas">Jiboia</p>
            </div>
            <div class="class-card">
                <img src="/assets/images/jiboia.png" alt=""class="img-card-plantas">
                <p class="p-card-plantas">Jiboia</p>
            </div>
            <div class="class-card">
                <img src="/assets/images/jiboia.png" alt=""class="img-card-plantas">
                <p class="p-card-plantas">Jiboia</p>
            </div>
        </div>
    </div>

    <div class="div-btn-carrossel">
        <button class="btn-carrossel" id="btn-carrossel-left" onclick="voltar()"></button>
        <button class="btn-carrossel" id="btn-carrossel-right" onclick="avancar()"></button>
    </div>

    <section class="section-conhecer-plantas">
        <div class="div-img-planta2">
            <img src="/assets/images/Jungle_Plant_2.svg" alt="">
        </div>
        <div class="div-info-conhecer-plantas">
            <h1>Toda planta merece um cuidado especial.</h1>
            <p class="p-frase1">Não sabe por que sua planta <br>
            <span class="fonte-destacada">não está crescendo</span>?</p>
            <p class="p-frase2">Aqui você encontra tudo o que precisa para cuidar das suas plantas: <br>
            dicas de rega, iluminação, ambiente  ideal e muito mais. <br>
            <span class="fonte-destacada">Aprenda</span> a cultivar e mantenha suas plantas sempre saudáveis.</p>
            <div class="div-btn-conhecer-plantas">
                <div class="div-btn-conhecer">
                    <a href="" class="btn-conhecer">Conhecer plantas</a>
                    <img src="/assets/images/Vector.svg" alt="" class="img-btn-conhecer">
                </div>
                <a href="" class="btn-jardim">Meu Jardim</a>
            </div>
        </div>
    </section>

    <section class="section-questionario">
        <div class="div-info1-questionario">
            <p>Descubra qual a planta ideal</p>
            <p>para sua rotina.</p>
        </div>
        <div class="div-info2-questionario">
            <div class="div-pesquisar-info2">
                <p class="p-pesquisar-info2">Explore as plantas <span class="fonte-destacada">mais populares</span> <br> do Brasil, conheça suas características e descubra os cuidados essenciais para cada espécie.</p>
                <a href="../public/pages/famous.html" class="a-pesquisar-info2">Pesquisar</a>
            </div>
            <div class="div-sugestoes-info2">
                <p class="p-sugestoes-info2">Descubra qual planta combina com você! <span class="fonte-destacada">Responda a algumas perguntas</span> e encontre a espécie ideal para sua rotina e seu ambiente.</p>
                <a href="../public/pages/famous.html" class="a-sugestoes-info2">Ver sugestões</a>
            </div>
        </div>
    </section>
    <section class="section-footer">
        <div class="div-img-logo-footer">
            <a href="../pages/home.html">
                <img src="../assets/images/img-logo-footer.svg" alt="">
            </a>
        </div>

        <div class="div-info-footer">
            <div class="div-bloco-footer">
                <h1>Explore</h1>
                <a href="#redirect-meujardim" class="a-footer">Meu Jardim</a>
                <a href="#redirect-questionario" class="a-footer">Encontre sua planta</a>
                <a href="#redirect-lojas-proximas" class="a-footer">Lojas próximas</a>
                <a href="#redirect-comunidade" class="a-footer">Comunidade</a>
                <a href="" class="a-footer">Ver perfil</a>
            </div>

            <div class="div-bloco-footer">
                <h1>Nossas Redes</h1>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Instagram</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Facebook</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">WhatsApp</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Twitter</p>
                    <img src="" alt="">
                </a>
            </div>

            <div class="div-bloco-footer">
                <h1>Receba atualizações</h1>
                <p>Cadastre seu email para receber notificações sobre suas plantas e atualizações sobre a nossa plataforma.</p>
                <div class="div-btn-footer">
                    <input type="text" name="" id="" placeholder="Seu melhor email" class="input-footer">
                    <a href="" class="a-enviar-footer">Enviar</a>
                </div>
            </div>
        </div>
    </section>
    `);
}


export function login() {
    return render(`
        <section class="section-login">
        <link rel="stylesheet" href="/styles/login.css">
        <link rel="stylesheet" href="/styles/reset.css">
            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-login"
            >

            <div class="div-info-login">

                <img
                    src="/assets/images/GardenHub.svg"
                    alt="GardenHub"
                    class="img-logo-login"
                >

                <h2 class="h2-frase">
                    Entre na sua conta
                </h2>

                <form
                    class="div-input-login"
                    method="POST"
                    action="/login"
                >

                    <input
                        type="email"
                        name="email"
                        placeholder="Seu melhor email"
                        class="class-input"
                        maxlength="100"
                        required
                        autocomplete="email"
                    >

                    <div class="div-input-senha-login">

                        <input
                            type="password"
                            name="senha"
                            placeholder="Senha"
                            class="class-input-senha"
                            required
                            autocomplete="current-password"
                        >

                        <button
                            type="button"
                            class="button-view-senha-login"
                            aria-label="Mostrar senha"
                        ></button>

                    </div>

                    <button
                        type="submit"
                        class="a-btn-entrar-login"
                    >
                        <p>Entrar</p>
                    </button>

                </form>

                <a
                    href="/esqueceu-senha"
                    class="btn-esqueci-senha"
                >
                    Esqueceu a senha?
                </a>

                <div class="div-criar-conta">

                    <p>Não tem uma conta?</p>

                    <a href="/cadastro">
                        Criar conta
                    </a>

                </div>

            </div>

        </section>

        <script src="/login.js" defer></script>
    `, "Login - GardenHub");
}




export function cadastro() {
    return render(`
        <link rel="stylesheet" href="/styles/register.css">
        <link rel="stylesheet" href="/styles/reset.css">
        <section class="section-register">

            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-register"
            >

            <div class="div-info-register">

                <img
                    src="/assets/images/GardenHub.svg"
                    alt="GardenHub"
                    class="img-logo-register"
                >

                <h2 class="h2-frase">
                    Crie sua conta
                </h2>

                <form
                    class="div-input-register"
                    method="POST"
                    action="/cadastro"
                >

                    <input
                        type="text"
                        name="nome"
                        placeholder="Nome"
                        class="class-input"
                        maxlength="100"
                        required
                    >

                    <input
                        type="email"
                        name="email"
                        placeholder="Seu melhor email"
                        class="class-input"
                        maxlength="100"
                        required
                    >

                    <div class="div-senha-register">

                        <input
                            type="password"
                            name="senha"
                            placeholder="Senha"
                            class="class-input-senha"
                            minlength="6"
                            required
                            autocomplete="new-password"
                        >

                        <button
                            type="button"
                            class="btn-view-senha"
                        ></button>

                    </div>

                    <div class="div-conf-senha-register">

                        <input
                            type="password"
                            name="confirmarSenha"
                            placeholder="Confirme sua senha"
                            class="class-input-conf-senha"
                            minlength="6"
                            required
                            autocomplete="new-password"
                        >

                        <button
                            type="button"
                            class="btn-view-senha"
                        ></button>

                    </div>

                    <button
                        type="submit"
                        class="a-btn-criar"
                    >
                        <p>Criar</p>
                    </button>

                </form>

            </div>

        </section>
        <script src="/pages/register.js" defer></script>
    `, "Cadastro - GardenHub");
}




export function esqueceuSenha() {
    return render(`
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/register.css">

        <section class="section-register">

            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-register"
            >

            <div class="div-info-register">

                <img
                    src="/assets/images/GardenHub.svg"
                    alt="GardenHub"
                    class="img-logo-register"
                >

                <h2 class="h2-frase">
                    Esqueceu sua senha?
                </h2>

                <p>
                    Informe o e-mail cadastrado para continuar.
                </p>

                <form
                    class="div-input-register"
                    method="POST"
                    action="/esqueceu-senha"
                >

                    <input
                        type="email"
                        name="email"
                        placeholder="Seu e-mail cadastrado"
                        class="class-input"
                        maxlength="100"
                        required
                    >

                    <button
                        type="submit"
                        class="a-btn-criar"
                    >
                        <p>Continuar</p>
                    </button>

                </form>

                <a href="/login">
                    Voltar para o login
                </a>

            </div>

        </section>
    `, "Esqueceu a senha - GardenHub");
}


export function alterarSenha(email = "") {
    return render(`
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/register.css">

        <section class="section-register">

            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-register"
            >

            <div class="div-info-register">

                <img
                    src="/assets/images/GardenHub.svg"
                    alt="GardenHub"
                    class="img-logo-register"
                >

                <h2 class="h2-frase">
                    Crie uma nova senha
                </h2>

                <p>
                    Digite sua nova senha abaixo.
                </p>

                <form
                    class="div-input-register"
                    method="POST"
                    action="/alterar-senha"
                >

                    <input
                        type="hidden"
                        name="email"
                        value="${String(email).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")}"
                    >

                    <div class="div-senha-register">

                        <input
                            type="password"
                            name="senha"
                            placeholder="Nova senha"
                            class="class-input-senha"
                            minlength="6"
                            required
                            autocomplete="new-password"
                        >

                    </div>

                    <div class="div-conf-senha-register">

                        <input
                            type="password"
                            name="confirmarSenha"
                            placeholder="Confirme sua nova senha"
                            class="class-input-conf-senha"
                            minlength="6"
                            required
                            autocomplete="new-password"
                        >

                    </div>

                    <button
                        type="submit"
                        class="a-btn-criar"
                    >
                        <p>Alterar senha</p>
                    </button>

                </form>

            </div>

        </section>
    `, "Alterar senha - GardenHub");
}


export function senhaAlterada() {
    return render(`
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/register.css">

        <section class="section-register">

            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-register"
            >

            <div class="div-info-register">

                <img
                    src="/assets/images/GardenHub.svg"
                    alt="GardenHub"
                    class="img-logo-register"
                >

                <h2 class="h2-frase">
                    Senha alterada!
                </h2>

                <p>
                    Sua senha foi alterada com sucesso.
                    Agora você já pode acessar sua conta.
                </p>

                <a
                    href="/login"
                    class="a-btn-criar"
                >
                    <p>Ir para o login</p>
                </a>

            </div>

        </section>
    `, "Senha alterada - GardenHub");
}


export function homePage() {

    return render(`
        <link rel="stylesheet" href="/styles/home.css">
        <link rel="stylesheet" href="/styles/reset.css">
        <script src="../pages/main.js" defer></script>
        <section class="section-home-top">
        <div class="div-navbar">
            <a href="../pages/home.html">
                <img src="../assets/images/logo-branco.svg" alt="">
            </a>
            <nav class="nav-btn-navbar">
                <a href="/meujardim/explorar" class="btn-navbar-x">Conhecer Plantas</a>
                <a href="/meujardim/suasplantas" class="btn-navbar">Meu Jardim</a>
                <a href="/perfil" class="btn-navbar-p">Perfil</a>
            </nav>
        </div>
    </section>

    <div class="div-menu">
        <a href="#redirect-meujardim" class="btn-menu">MEU JARDIM</a>
        <a href="#redirect-lojas-proximas" class="btn-menu" id="redirect-meujardim">LOJAS PRÓXIMAS DE VOCÊ</a>
        <a href="#redirect-comunidade" class="btn-menu">COMUNIDADE</a>
        <a href="#redirect-questionario" class="btn-menu">DESCUBRA SUA PLANTA</a>
    </div>

    <div class="div-frase1">ADICIONE PLANTAS NO SEU JARDIM PESSOAL</div>

    <div class="div-bloco1-home">
        <div class="div-img-bloco1-home"></div>
        <div class="div-info-bloco1-home">
            <div class="div-p-escaneie">
                <p class="p-escaneie" id="fonte-destacada">ESCANEIE AS</p>
                <p class="p-escaneie">PLANTAS DA SUA</p>
                <p class="p-escaneie">CASA E TRAGA ELAS</p>
                <p class="p-escaneie">PARA SEU JARDIM</p>
                <p class="p-escaneie" id="fonte-destacada">VIRTUAL.</p>
                </div>
            <a href="/meujardim/suasplantas" class="btn-acessar-jardim">Acessar Jardim</a>
        </div>
    </div>

    <div class="div-frase2" id="redirect-lojas-proximas">
        <p class="p-frase2">TEM ALGO FALTANDO PARA SUA PLANTA?</p>
        <p class="p2-frase2">ENCONTRE LOJAS PERTO DE VOCÊ!</p>
    </div>

    <section class="section-carrossel-lojas">
        <div class="div-rotacao-cards">
            <div id="card1" class="cards">
            <div class="div-img-cards"></div>
            <div class="div-info-card">
                <div class="div-infos-top-card">
                    <h1>Flores ale</h1>
                    <p><span id="fonte-destacada">Aberto</span> agora</p>
                </div>
                <p class="p-endereco-card">Av. das Nações Unidas, 22540 - Jurubatuba, São Paulo - SP</p>
                <div class="div-infos-bottom-card">
                    <p>Proximidade: 1,0km</p>
                    <div class="div-estrelas">
                        <p>Avaliação: </p>
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                    </div>
                    <p>Funcionamento: 10hrs - 22hrs</p>
                    <p>Contato: 011950527989</p>
                </div>
            </div>
        </div>

        <div id="card2" class="cards">
            <div class="div-img-cards"></div>
            <div class="div-info-card">
                <div class="div-infos-top-card">
                    <h1>Giuliana Flores</h1>
                    <p><span id="fonte-destacada">Aberto</span> agora</p>
                </div>
                <p class="p-endereco-card">Av. das Nações Unidas, 22540 - Jurubatuba, São Paulo - SP</p>
                <div class="div-infos-bottom-card">
                    <p>Proximidade: 1,0km</p>
                    <div class="div-estrelas">
                        <p>Avaliação: </p>
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                    </div>
                    <p>Funcionamento: 10hrs - 22hrs</p>
                    <p>Contato: 011950527989</p>
                </div>
            </div>
        </div>

        <div id="card2" class="cards">
            <div class="div-img-cards"></div>
            <div class="div-info-card">
                <div class="div-infos-top-card">
                    <h1>Art Barro Garden</h1>
                    <p><span id="fonte-destacada">Aberto</span> agora</p>
                </div>
                <p class="p-endereco-card">Av. das Nações Unidas, 22540 - Jurubatuba, São Paulo - SP</p>
                <div class="div-infos-bottom-card">
                    <p>Proximidade: 1,0km</p>
                    <div class="div-estrelas">
                        <p>Avaliação: </p>
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                        <img src="../assets/images/image 93.svg" alt="">
                    </div>
                    <p>Funcionamento: 10hrs - 22hrs</p>
                    <p>Contato: 011950527989</p>
                </div>
            </div>
        </div>
        </div>
    </section>

    <div class="div-btn-carrossel" id="redirect-comunidade">
            <button class="btn-carrossel" id="btn-carrossel-left" onclick="voltar()"></button>
            <button class="btn-carrossel" id="btn-carrossel-right" onclick="avancar()"></button>
    </div>

    <section class="section-comunidade">
        <div class="div-info-comunidade">
            <div class="div-p-info-comunidade">
                <p class="p-info-comunidade">COMPARTILHE, SE</p>
                <p class="p-info-comunidade"><span id="fonte-destacada">CONECTE</span> E INTERAJA</p>
                <p class="p-info-comunidade">COM OUTRAS <span id="fonte-destacada">PESSOAS</span></p>
                <p class="p-info-comunidade">QUE TAMBÉM AMEM</p>
                <p class="p-info-comunidade">PLANTAS.</p>
            </div>

            <a href="/feed" class="a-btn-comunidade">
                <p>Ver Comunidade</p>
                <img src="../assets/icons/vector-btn-comunidade.png" alt="">
            </a>
        </div>
        <div class="div-img-comunidade"></div>
    </section>

    <section class="section-famous-plants" id="redirect-questionario">
        <div class="div-img-famous-plants"></div>
        <div class="div-info-famous-plants">
            <div class="div-p-info-famous-plants">
                <p><span id="fonte-destacada">RESPONDA</span> UM </p>
                <p>FORMULÁRIO E</p>
                <p><span id="fonte-destacada">DESCUBRA</span> QUAL SUA</p>
                <p>PLANTA IDEAL</p>
            </div>
            <p class="p-frase-famous-plants">PREENCHA SUAS NECESSIDADES E LIMITES PARA QUE POSSAMOS TE AJUDAR A ESCOLHER UMA PLANTA.</p>
            <button type="button" class="a-btn-famous-plants" onclick="document.getElementById('modal-questionario').showModal()">
                <p>Responder</p>
                <img src="../assets/icons/vector-btn-comunidade.png" alt="">
            
            </button>
        </div>
    </section>

    <section class="section-footer">
        <div class="div-img-logo-footer">
            <a href="/">
                <img src="../assets/images/img-logo-footer.svg" alt="">
            </a>
        </div>

        <div class="div-info-footer">
            <div class="div-bloco-footer">
                <h1>Explore</h1>
                <a href="/meujardim/suasplantas" class="a-footer">Meu Jardim</a>
                <a href="/meujardim/explorar" class="a-footer">Encontre sua planta</a>
                <a href="/lojas-proximas" class="a-footer">Lojas próximas</a>
                <a href="/feed" class="a-footer">Comunidade</a>
                <a href="/perfil" class="a-footer">Ver perfil</a>
            </div>

            <div class="div-bloco-footer">
                <h1>Nossas Redes</h1>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Instagram</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Facebook</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">WhatsApp</p>
                    <img src="" alt="">
                </a>
                <a href="" class="a-redes-footer">
                    <p class="a-footer">Twitter</p>
                    <img src="" alt="">
                </a>
            </div>

            <div class="div-bloco-footer">
                <h1>Receba atualizações</h1>
                <p>Cadastre seu email para receber notificações sobre suas plantas e atualizações sobre a nossa plataforma.</p>
                <div class="div-btn-footer">
                    <input type="text" name="" id="" placeholder="Seu melhor email" class="input-footer">
                    <a href="" class="a-enviar-footer">Enviar</a>
                </div>
            </div>
        </div>
    </section>
<dialog id="modal-questionario" class="modal-questionario">
    <form method="POST" action="/meujardim/pesquisa" class="form-questionario">
        
        <div class="header-modal">
            <h2>Descubra sua planta ideal</h2>
            <button type="button" class="btn-fechar-modal" onclick="document.getElementById('modal-questionario').close()">X</button>
        </div>

        <fieldset>
            <legend>1. Onde você pretende colocar sua planta?</legend>
            <label><input type="radio" name="resposta1" value="Dentro de casa" required> Dentro de casa</label>
            <label><input type="radio" name="resposta1" value="No quintal ou jardim"> No quintal ou jardim</label>
            <label><input type="radio" name="resposta1" value="Na varanda"> Na varanda</label>
        </fieldset>

        <fieldset>
            <legend>2. Como é a iluminação desse ambiente?</legend>
            <label><input type="radio" name="resposta2" value="Recebe sol direto" required> Recebe sol direto</label>
            <label><input type="radio" name="resposta2" value="Recebe luz indireta"> Recebe luz indireta</label>
            <label><input type="radio" name="resposta2" value="Tem pouca luz natural"> Tem pouca luz natural</label>
        </fieldset>
        <fieldset>
            <legend>3. Quanto tempo você pode dedicar a sua planta?</legend>
            <label><input type="radio" name="resposta3" value="Pouco tempo" required> Pouco tempo</label>
            <label><input type="radio" name="resposta3" value="Alguns dias na semana"> Alguns dias na semana</label>
            <label><input type="radio" name="resposta3" value="Posso cuidar frequentemente"> Posso cuidar frequentemente</label>
        </fieldset>


        <fieldset>
            <legend>4. O que você prefere?</legend>
            <label><input type="radio" name="resposta4" value="Plantas com flores" required> Plantas com flores</label>
            <label><input type="radio" name="resposta4" value="Plantas com folhagens"> Plantas com folhagens</label>
            <label><input type="radio" name="resposta4" value="Plantas para temperos ou chás"> Plantas para temperos ou chás</label>
        </fieldset>

        <div class="footer-modal">
            <button type="button" onclick="document.getElementById('modal-questionario').close()">Cancelar</button>
            <button type="submit" class="btn-enviar-questionario">Ver minha planta ideal</button>
        </div>
    </form>
</dialog>
        ${logoutButton()}

    `, "Início - GardenHub");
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
            ${link("/home", "Início")}
        </p>

    `, "Suas Plantas - GardenHub");
}



export function explorar(plantas, chave = "", valor = "", recomendadas = []) {

    const montarCard = (planta, mostrarPontuacao = false) => `
        <div class="div-card">
            <div class="div-img-card">
                <img src="${escapeHTML(planta.imagem || '/assets/images/planta-default.jpg')}" alt="${escapeHTML(planta.explorePlanta)}">
            </div>
            <div class="div-info-card">
                <div class="div-nome-planta">
                    <p>${escapeHTML(planta.explorePlanta)}</p>
                    <p id="p-interno">${escapeHTML(planta.exploreTipo)}</p>
                </div>
                <div class="div-nomecientifico-planta">
                    <p>${escapeHTML(planta.explorePlantaReal)}</p>
                </div>
                <div class="div-info-bottom-card">
                    <div class="div-info1-card">
                        <div>
                            <p>AMBIENTE</p>
                            <p>${escapeHTML(planta.ambientes || "-")}</p>
                        </div>
                        <div>
                            <p>ILUMINAÇÃO</p>
                            <p>${escapeHTML(planta.iluminacoes || "-")}</p>
                        </div>
                    </div>
                    <div class="div-info2-card">
                        <div>
                            <p>MANUTENÇÃO</p>
                            <p>${escapeHTML(planta.manutencao || "-")}</p>
                        </div>
                        ${mostrarPontuacao ? `
                        <div>
                            <p>COMPATIBILIDADE</p>
                            <p>${planta.pontuacao}/5</p>
                        </div>` : ``}
                    </div>
                </div>
            </div>
        </div>
    `;

    const cardsRecomendadas = recomendadas.map(p => montarCard(p, true)).join("");
    const cardsTodas = plantas.map(p => montarCard(p, false)).join("");

    return render(`
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/famous.css">

        <section class="section-famous-top">
            <div class="section-famous-navbar">
                <div class="div-navbar">
                    <a href="/home"><img src="../assets/images/logo-branco.svg" alt=""></a>
                    <nav class="nav-btn-navbar">
                        <a href="/meujardim/explorar" class="btn-navbar-x">Conhecer Plantas</a>
                        <a href="/meujardim/suasplantas" class="btn-navbar">Meu Jardim</a>
                        <a href="/perfil" class="btn-navbar-p">Perfil</a>
                    </nav>
                </div>
            </div>
            <div class="div-info-header">
                <p id="p1-header">Não sabe por <span class="fonte-destacada">qual planta começar?</span></p>
                <p id="p2-header"><span class="fonte-destacada">Consulte</span> as mais populares</p>
            </div>
        </section>

        <div class="div-frase1-famous">
            <p>Plantas <span class="fonte-destacada">mais famosas</span> no Brasil, divididas</p>
            <p>em <span class="fonte-destacada">categorias</span>.</p>
        </div>

        <div class="div-pesquisa">
            <form action="/meujardim/explorar" method="GET" class="div-input">
                <select name="chave" class="select-pesquisa">
                    <option value="explorePlanta">Nome da Planta</option>
                    <option value="explorePlantaReal">Planta Real</option>
                    <option value="exploreTipo">Tipo</option>
                </select>
                <input type="text" name="valor" class="input-pesquisa" placeholder="Pesquisar plantas..." value="${escapeHTML(valor)}">
                <button type="submit" class="div-img-icon-pesquisa">
                    <img src="../assets/icons/icon-pesquisa.svg" alt="">
                </button>
                </form>
                <nav>
                    <a href="/meujardim/explorar"><button class="btn-limpar">Limpar Filtros</button></a>
                </nav>
        </div>

        ${recomendadas.length > 0 ? `
        <div class="div-frase1-famous">
            <p>🌱 <span class="fonte-destacada">Recomendadas pra você</span></p>
            <p>Baseado nas suas respostas do questionário.</p>
        </div>
        <section class="section-cards">
            ${cardsRecomendadas}
        </section>
        <hr>
        ` : ``}

        <div class="div-frase1-famous">
            <p>Todas as <span class="fonte-destacada">plantas</span></p>
        </div>
        <section class="section-cards">
            ${cardsTodas || `<p>Nenhuma planta encontrada.</p>`}
        </section>

        <p>${link("/home", "Voltar para home")}</p>
    `, "Explore - GardenHub");
}



export function feed(posts = [], minhasPlantas = [], usuarioId = null) {

    // =========================================
    // 1. ÍCONES DE CURTIDA E COMENTÁRIO
    // =========================================

    const iconeCurtida = `
        <svg
            class="icone-curtida"
            viewBox="0 0 56 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M28 49
                C24 44 4 31 4 17
                C4 8 10 3 18 3
                C23 3 27 7 28 11
                C30 7 34 3 40 3
                C48 3 53 9 53 17
                C53 31 33 44 28 49Z"
                stroke="#159B25"
                stroke-width="5"
                stroke-linecap="round"
                stroke-linejoin="round"
            />
        </svg>
    `;

    const iconeComentario = `
        <svg
            class="icone-comentario"
            viewBox="0 0 54 56"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
        >
            <path
                d="M4 4 H50 V43 H15 L4 52 V4Z"
                stroke="#159B25"
                stroke-width="5"
                stroke-linecap="square"
                stroke-linejoin="miter"
            />
        </svg>
    `;


    // =========================================
    // 2. OPÇÕES DE PLANTAS DO USUÁRIO
    // =========================================

    const opcoesPlantas = minhasPlantas.map(planta => `
        <option value="${escapeHTML(planta.id)}">
            ${escapeHTML(planta.nomePlanta)}
        </option>
    `).join("");


    // =========================================
    // 3. FORMATAR DATA
    // =========================================

    function formatarData(data) {

        if (!data) return "";

        const valor = data instanceof Date
            ? data
            : new Date(data);

        if (Number.isNaN(valor.getTime())) {
            return String(data);
        }

        return valor.toLocaleDateString("pt-BR");
    }


    // =========================================
    // 4. MONTAR PUBLICAÇÕES
    // =========================================

    const publicacoes = posts.map(post => {

        // -------------------------------------
        // IMAGENS
        // -------------------------------------

        const imagens = post.imagensLista || (
            post.imagem ? [post.imagem] : []
        );

        const imagensValidas = imagens
            .map(imagem => typeof imagem === "string"
                ? imagem
                : imagem.caminhoImagem
            )
            .filter(Boolean);

        const imagensHTML = imagensValidas.length > 0 ? `

            <div class="carrossel-post">

                <div class="carrossel-imagens">

                    ${imagensValidas.map((caminho, index) => `
                        <img
                            src="${escapeHTML(caminho)}"
                            alt="Imagem ${index + 1} da publicação"
                            class="img-post-1 ${index === 0 ? "imagem-ativa" : ""}"
                        >
                    `).join("")}

                </div>

                ${imagensValidas.length > 1 ? `

                    <button
                        type="button"
                        class="carrossel-btn carrossel-anterior"
                        aria-label="Imagem anterior"
                    >
                        &#10094;
                    </button>

                    <button
                        type="button"
                        class="carrossel-btn carrossel-proximo"
                        aria-label="Próxima imagem"
                    >
                        &#10095;
                    </button>

                    <div class="carrossel-indicadores">

                        ${imagensValidas.map((_, index) => `
                            <button
                                type="button"
                                class="indicador ${index === 0 ? "indicador-ativo" : ""}"
                                aria-label="Ir para imagem ${index + 1}"
                            ></button>
                        `).join("")}

                    </div>

                    <span class="carrossel-contador">
                        1 / ${imagensValidas.length}
                    </span>

                ` : ""}

            </div>

        ` : "";


        // -------------------------------------
        // COMENTÁRIOS
        // -------------------------------------

        const comentarios = (post.comentariosLista || [])
            .map(comentario => `

                <div class="comentario">

                    <div class="comentario-cabecalho">

                        <strong>
                            ${escapeHTML(comentario.nome)}
                        </strong>

                        <small>
                            ${formatarData(comentario.dataComentario)}
                        </small>

                    </div>

                    <p>
                        ${escapeHTML(comentario.texto)}
                    </p>

                    ${Number(comentario.usuario_id) === Number(usuarioId) ? `

                        <form
                            action="/feed/comentarios/excluir"
                            method="POST"
                        >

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

                </div>

            `).join("");


        // -------------------------------------
        // EXCLUSÃO DA PUBLICAÇÃO
        // -------------------------------------

        const botaoExcluir = Number(post.usuario_id) === Number(usuarioId)
            ? `

                <form
                    action="/feed/excluir"
                    method="POST"
                    onsubmit="return confirm('Deseja realmente excluir esta publicação?')"
                >

                    <input
                        type="hidden"
                        name="post_id"
                        value="${escapeHTML(post.id)}"
                    >

                    <button type="submit">
                        Excluir publicação
                    </button>

                </form>

            `
            : "";


        // -------------------------------------
        // CURTIDAS
        // -------------------------------------

        const usuarioCurtiu = Number(post.usuarioCurtiu) > 0;

        const totalCurtidas = Number(post.totalCurtidas) || 0;

        const totalComentarios = Number(post.totalComentarios) || 0;


        // -------------------------------------
        // PUBLICAÇÃO COMPLETA
        // -------------------------------------

        return `

            <article class="post-feed">

                <div class="post-cabecalho">

                    <div class="post-informacoes-autor">

                        <strong>
                            ${escapeHTML(post.autor || "Usuário")}
                        </strong>

                        <small>
                            ${formatarData(post.dataExibicao || post.dataPost)}
                        </small>

                    </div>

                    ${botaoExcluir}

                </div>


                <div class="post-conteudo">

                    <p class="post-descricao">
                        ${escapeHTML(post.descricao || "")}
                    </p>

                    ${post.nomePlanta ? `
                        <p class="post-planta">
                            Planta associada:
                            <strong>${escapeHTML(post.nomePlanta)}</strong>
                        </p>
                    ` : ""}

                    ${imagensHTML}

                </div>


                <!-- CURTIDAS E COMENTÁRIOS -->

                <div class="post-acoes">

                    <form
                        action="/feed/curtir"
                        method="POST"
                    >

                        <input
                            type="hidden"
                            name="post_id"
                            value="${escapeHTML(post.id)}"
                        >

                        <button
                            type="submit"
                            class="btn-curtir"
                            aria-label="${usuarioCurtiu ? "Descurtir" : "Curtir"} publicação"
                        >

                            ${iconeCurtida}

                            <span>
                                ${usuarioCurtiu ? "Descurtir" : "Curtir"}
                                (${totalCurtidas})
                            </span>

                        </button>

                    </form>


                    <div class="contador-comentarios">

                        ${iconeComentario}

                        <span>
                            ${totalComentarios}
                            ${totalComentarios === 1 ? "comentário" : "comentários"}
                        </span>

                    </div>

                </div>


                <!-- ÁREA DE COMENTÁRIOS -->

                <div class="post-comentarios">

                    <div class="lista-comentarios">

                        ${comentarios || `
                            <p>
                                Ainda não há comentários.
                            </p>
                        `}

                    </div>


                    <form
                        action="/feed/comentar"
                        method="POST"
                        class="form-comentario"
                    >

                        <input
                            type="hidden"
                            name="post_id"
                            value="${escapeHTML(post.id)}"
                        >

                        <input
                            type="text"
                            name="texto"
                            maxlength="255"
                            placeholder="Escreva um comentário..."
                            required
                        >

                        <button type="submit">
                            Comentar
                        </button>

                    </form>

                </div>

            </article>

        `;

    }).join("");


    // =========================================
    // 5. PÁGINA DO FEED
    // =========================================

    return render(`

        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/feed.css">


        <!-- NAVBAR -->

        <section class="section-home-top" id="inicio">

            <div class="div-navbar">

                <a href="/home">

                    <img
                        src="/assets/images/logo-branco.svg"
                        alt="GardenHub"
                    >

                </a>

                <nav class="nav-btn-navbar">

                    <a
                        href="/meujardim/explorar"
                        class="btn-navbar-x"
                    >
                        Conhecer Plantas
                    </a>

                    <a
                        href="/meujardim/suasplantas"
                        class="btn-navbar"
                    >
                        Meu Jardim
                    </a>

                    <a
                        href="/perfil"
                        class="btn-navbar-p"
                    >
                        Perfil
                    </a>

                </nav>

            </div>

        </section>


        <!-- CONTEÚDO DO FEED -->

        <section class="feed-all">


            <!-- FORMULÁRIO DE PUBLICAÇÃO -->

            <section class="section-feed">

                <h2 class="feed-mgs">
                    Compartilhe com a comunidade
                </h2>

                <form
                    action="/feed/publicar"
                    method="POST"
                    enctype="multipart/form-data"
                    class="form-publicacao"
                >

                    <div class="div-container-feed">

                        <div class="div-ideas">

                            <textarea
                                name="descricao"
                                id="descricao"
                                maxlength="255"
                                placeholder="Compartilhe ideias, dicas, novidades e experiências..."
                                required
                            ></textarea>

                        </div>


                        <label
                            for="imagens"
                            class="div-feed-image"
                        >

                            <img
                                src="/assets/icons/image.png"
                                alt="Adicionar imagem"
                            >

                            <h3>Adicionar imagem</h3>

                            <p>Selecione suas fotos</p>

                            <input
                                type="file"
                                name="imagens"
                                id="imagens"
                                accept="image/jpeg,image/png,image/webp,image/gif"
                                multiple
                            >

                        </label>

                    </div>


                    <div class="div-plant-association">

                        <label for="planta_id">
                            Associar a uma planta
                        </label>

                        <select
                            name="planta_id"
                            id="planta_id"
                        >

                            <option value="">
                                Nenhuma planta
                            </option>

                            ${opcoesPlantas}

                        </select>

                    </div>


                    <button
                        type="submit"
                        class="btn-feed-publicar"
                    >
                        Publicar
                    </button>

                </form>

            </section>


            <!-- PUBLICAÇÕES -->

            <h2 class="feed-posts">
                Todos os Posts
            </h2>

            <section class="feed-all-posts">

                ${publicacoes || `

                    <p>
                        Ainda não existem publicações.
                        Seja o primeiro a compartilhar!
                    </p>

                `}

            </section>

        </section>


        <!-- =====================================
             FUNCIONAMENTO DO CARROSSEL
        ====================================== -->

        <script>

            (() => {

                const carrosseis = document.querySelectorAll(".carrossel-post");

                carrosseis.forEach(carrossel => {

                    const imagens = carrossel.querySelectorAll(".img-post-1");

                    const anterior = carrossel.querySelector(".carrossel-anterior");

                    const proximo = carrossel.querySelector(".carrossel-proximo");

                    const indicadores = carrossel.querySelectorAll(".indicador");

                    const contador = carrossel.querySelector(".carrossel-contador");

                    let imagemAtual = 0;

                    if (imagens.length <= 1) return;


                    function atualizarCarrossel() {

                        imagens.forEach((imagem, index) => {

                            imagem.classList.toggle(
                                "imagem-ativa",
                                index === imagemAtual
                            );

                        });

                        indicadores.forEach((indicador, index) => {

                            indicador.classList.toggle(
                                "indicador-ativo",
                                index === imagemAtual
                            );

                        });

                        if (contador) {
                            contador.textContent =
                                (imagemAtual + 1) + " / " + imagens.length;
                        }

                    }


                    if (anterior) {

                        anterior.addEventListener("click", () => {

                            imagemAtual--;

                            if (imagemAtual < 0) {
                                imagemAtual = imagens.length - 1;
                            }

                            atualizarCarrossel();

                        });

                    }


                    if (proximo) {

                        proximo.addEventListener("click", () => {

                            imagemAtual++;

                            if (imagemAtual >= imagens.length) {
                                imagemAtual = 0;
                            }

                            atualizarCarrossel();

                        });

                    }


                    indicadores.forEach((indicador, index) => {

                        indicador.addEventListener("click", () => {

                            imagemAtual = index;

                            atualizarCarrossel();

                        });

                    });

                });

            })();

        </script>

    `, "Feed - GardenHub");

}






export function perfil(dados = {}) {

    // Escapar informações para evitar HTML indevido
    const escapar = (valor = "") => String(valor).replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);

    // Dados do usuário
    const nome = escapar(dados.nome || "Usuário");
    const email = escapar(dados.email || "");
    const sobreMim = escapar(dados.sobreMim || "");

    // Estatísticas
    const totalPlantas = Number(dados.totalPlantas) || 0;
    const totalPosts = Number(dados.totalPosts) || 0;
    const totalCurtidas = Number(dados.totalCurtidas) || 0;

    // Listas
    const minhasPlantas = dados.minhasPlantas || [];
    const minhasPublicacoes = dados.minhasPublicacoes || [];

    return render(`

        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/perfil.css">

        <!-- CABEÇALHO -->

        <section class="section-header-perfil">

            <div class="div-navbar">

                <a href="/home">
                    <img
                        src="/assets/images/logo-branco.svg"
                        alt="GardenHub"
                    >
                </a>

                <nav class="nav-btn-navbar">

                    <a href="/meujardim/explorar" class="btn-navbar-x">
                        Conhecer Plantas
                    </a>

                    <a href="/meujardim" class="btn-navbar">
                        Meu Jardim
                    </a>

                    <a href="/perfil" class="btn-navbar-p">
                        Perfil
                    </a>

                </nav>

            </div>

        </section>

        <!-- DADOS DO PERFIL -->

        <div class="div-dados-perfil">

            <div class="div-img-perfil"></div>

            <div class="div-separadora">

                <div class="div-info-perfil">

                    <p class="p-ola-perfil">Olá,</p>

                    <p class="p-nome-perfil">
                        ${nome}
                    </p>

                    <a
                        href="#"
                        class="btn-editar-perfil"
                        id="abrir-modal"
                    >

                        <img
                            src="/assets/icons/icon-edit.svg"
                            alt=""
                        >

                        <p>Editar</p>

                        </a>
                        
                        <form method="POST" action="/logout" class="form-logout">
        <button type="submit" class="btn-editar-perfil">
            Sair
        </button>
    </form>
                </div>

                <div class="div-social-info-perfil">

                    <div class="div-stats-perfil">

                        <div class="div-class-stat-perfil">
                            <p>Plantas</p>
                            <p>${totalPlantas}</p>
                        </div>

                        <div class="div-class-stat-perfil">
                            <p>Posts</p>
                            <p>${totalPosts}</p>
                        </div>

                        <div class="div-class-stat-perfil">
                            <p>Likes</p>
                            <p>${totalCurtidas}</p>
                        </div>

                    </div>

                    <a
                        href="/meujardim"
                        class="btn-acessar-jardim"
                    >

                        <img
                            src="/assets/icons/icon-flor-acessar-jardim.svg"
                            alt=""
                        >

                        <p>Acessar Meu Jardim</p>

                    </a>

                </div>

            </div>

        </div>

        <!-- MODAL DE EDIÇÃO -->

        <div class="modal-perfil" id="modal-perfil">

            <div class="conteudo-modal-perfil">

                <button
                    type="button"
                    class="btn-fechar-modal"
                    id="fechar-modal"
                    aria-label="Fechar"
                >
                    &times;
                </button>

                <h2>Editar perfil</h2>

                <p>Atualize suas informações pessoais.</p>

                <form
                    method="POST"
                    action="/perfil/editar"
                >

                    <div class="campo-modal-perfil">

                        <label for="nome">Nome</label>

                        <input
                            type="text"
                            name="nome"
                            id="nome"
                            value="${nome}"
                            maxlength="100"
                            required
                        >

                    </div>

                    <div class="campo-modal-perfil">

                        <label for="email">E-mail</label>

                        <input
                            type="email"
                            name="email"
                            id="email"
                            value="${email}"
                            maxlength="100"
                            required
                        >

                    </div>

                    <div class="campo-modal-perfil">

    <label for="sobreMim">Sobre mim</label>

    <textarea
        name="sobreMim"
        id="sobreMim"
        rows="4"
        placeholder="Compartilhe um pouco da sua história, seus interesses e sua relação com as plantas..."
    >${sobreMim}</textarea>

</div>

                    <div class="campo-modal-perfil">

                        <label for="senha">Nova senha</label>

                        <input
                            type="password"
                            name="senha"
                            id="senha"
                            placeholder="Digite uma nova senha"
                        >

                        <small>
                            Deixe em branco caso não queira alterar sua senha.
                        </small>

                    </div>

                    <div class="botoes-modal-perfil">

                        <button
                            type="button"
                            id="cancelar-modal"
                        >
                            Cancelar
                        </button>

                        <button type="submit">
                            Salvar alterações
                        </button>

                    </div>

                </form>

            </div>

        </div>

        <!-- SOBRE MIM -->

        <section class="section-sobre-mim">

            <div class="div-sobre-mim">

                <h2>Sobre mim</h2>

                <p class="texto-sobre-mim">
                    ${sobreMim || "Este usuário ainda não adicionou uma biografia."}
                </p>

            </div>

        </section>

        <!-- PLANTAS ADICIONADAS -->

        <section class="section-plantas-adicionadas">

            <div class="div-plantas-adicionadas">

                <h2>Minhas plantas</h2>

                <div class="lista-plantas-perfil">

                    ${
                        minhasPlantas.length > 0

                        ? minhasPlantas.map(planta => `

                            <div class="card-planta-perfil">

                                <h3>
                                    ${escapar(planta.apelidoPlanta || planta.nomePlanta)}
                                </h3>

                                <p>
                                    ${escapar(planta.nomePlanta)}
                                </p>

                                <p>
                                    Tipo: ${escapar(planta.tipo || "Não informado")}
                                </p>

                                <p>
                                    Saúde: ${Number(planta.saude) || 0}%
                                </p>

                            </div>

                        `).join("")

                        : `
                            <p>
                                Você ainda não adicionou nenhuma planta.
                            </p>
                        `
                    }

                </div>

            </div>

        </section>

        <!-- PUBLICAÇÕES ADICIONADAS -->

        <section class="section-publicacoes-adicionadas">

            <div class="div-publicacoes-adicionadas">

                <h2>Minhas publicações</h2>

                <div class="lista-publicacoes-perfil">

                    ${
                        minhasPublicacoes.length > 0

                        ? minhasPublicacoes.map(post => `

                            <div class="card-publicacao-perfil">

                                <p class="descricao-publicacao-perfil">
                                    ${escapar(post.descricao || "")}
                                </p>

                                <p>
                                    Planta:
                                    ${escapar(post.nomePlanta || "Não informada")}
                                </p>

                                <small>
                                    ${
                                        post.dataPost
                                            ? new Date(post.dataPost).toLocaleDateString("pt-BR")
                                            : ""
                                    }
                                </small>

                            </div>

                        `).join("")

                        : `
                            <p>
                                Você ainda não fez nenhuma publicação.
                            </p>
                        `
                    }

                </div>

            </div>

        </section>

        <!-- FOOTER -->

        <section class="section-footer">

            <div class="div-img-logo-footer">

                <a href="/home">

                    <img
                        src="/assets/images/img-logo-footer.svg"
                        alt="GardenHub"
                    >

                </a>

            </div>

            <div class="div-info-footer">

                <div class="div-bloco-footer">

                    <h1>Explore</h1>

                    <a href="/meujardim" class="a-footer">
                        Meu Jardim
                    </a>

                    <a href="/meujardim/explorar" class="a-footer">
                        Encontre sua planta
                    </a>

                    <a href="#redirect-lojas-proximas" class="a-footer">
                        Lojas próximas
                    </a>

                    <a href="/feed" class="a-footer">
                        Comunidade
                    </a>

                    <a href="/perfil" class="a-footer">
                        Ver perfil
                    </a>

                </div>

                <div class="div-bloco-footer">

                    <h1>Nossas Redes</h1>

                    <a href="" class="a-redes-footer">
                        <p class="a-footer">Instagram</p>
                        <img src="" alt="">
                    </a>

                    <a href="" class="a-redes-footer">
                        <p class="a-footer">Facebook</p>
                        <img src="" alt="">
                    </a>

                    <a href="" class="a-redes-footer">
                        <p class="a-footer">WhatsApp</p>
                        <img src="" alt="">
                    </a>

                    <a href="" class="a-redes-footer">
                        <p class="a-footer">Twitter</p>
                        <img src="" alt="">
                    </a>

                </div>

                <div class="div-bloco-footer">

                    <h1>Receba atualizações</h1>

                    <p>
                        Cadastre seu email para receber notificações
                        sobre suas plantas e atualizações sobre a nossa plataforma.
                    </p>

                    <div class="div-btn-footer">

                        <input
                            type="email"
                            placeholder="Seu melhor email"
                            class="input-footer"
                        >

                        <a href="" class="a-enviar-footer">
                            Enviar
                        </a>

                    </div>

                </div>

            </div>

        </section>

        <!-- JAVASCRIPT DO MODAL -->

        <script>

            const modalPerfil = document.getElementById("modal-perfil");

            const abrirModalPerfil = document.getElementById("abrir-modal");

            const fecharModalPerfil = document.getElementById("fechar-modal");

            const cancelarModalPerfil = document.getElementById("cancelar-modal");

            abrirModalPerfil.addEventListener("click", (evento) => {

                evento.preventDefault();

                modalPerfil.classList.add("ativo");

            });

            fecharModalPerfil.addEventListener("click", () => {

                modalPerfil.classList.remove("ativo");

            });

            cancelarModalPerfil.addEventListener("click", () => {

                modalPerfil.classList.remove("ativo");

            });

            modalPerfil.addEventListener("click", (evento) => {

                if (evento.target === modalPerfil) {

                    modalPerfil.classList.remove("ativo");

                }

            });

            document.addEventListener("keydown", (evento) => {

                if (evento.key === "Escape") {

                    modalPerfil.classList.remove("ativo");

                }

            });

        </script>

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
        <link rel="stylesheet" href="./styles/404.css">
        <section class="section-404">
            <div class="div-erro-404">
                <p class="p-erro-404-1">ERRO 404</p>
            </div>

            <div class="div-img-404">
                <img src="./assets/images/img-toalinha-404.svg" alt="">
            </div>

            <div class="div-erro-404">
                <p class="p-erro-404-2">ERRO 404</p>
            </div>
    </section>

        <p>
            ${link("/", "Ir para o início")}
        </p>

    `, "404 - GardenHub");
}