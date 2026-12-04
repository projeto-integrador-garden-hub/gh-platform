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
    <!-- VLibras -->
    <div vw class="enabled">
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper>
            <div class="vw-plugin-top-wrapper"></div>
        </div>
    </div>

    ${content}

    <!-- Script do VLibras -->
    <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
    <script>
        new window.VLibras.Widget('https://vlibras.gov.br/app');
    </script>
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
        <link rel="stylesheet" href="/styles/home.css">
        <script src="/pages/landing.js" defer></script>
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Braah+One&display=swap" rel="stylesheet">
        <script src="/public/pages/main.js" defer></script>
        <section class="section-home-top" id="home">
        <div class="div-navbar">
            <a href="../pages/home.html">
                <img src="../assets/images/logo-branco.svg" alt="">
            </a>
            <nav class="nav-btn-navbar">
                <a href="/login" class="btn-navbar-x">Entre</a>
                <a href="/cadastro" class="btn-navbar">Cadastre-se</a>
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
            <button type="button" class="a-btn-famous-plants">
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

    <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>
    `);
}


export function login() {
    return render(`
        <section class="section-login">
        <link rel="stylesheet" href="/styles/login.css">
        <link rel="stylesheet" href="/styles/reset.css">

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>


        <img
        src="/assets/images/Rectangle 514.svg"
        alt=""
        class="img-login"
        >
        
        <div class="div-info-login">
        
        <a href="/" class="a-logo-login">
                <img src="../assets/images/GardenHub.svg" alt="Imagem da tela de login.">
        </a>
        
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
        id="btn-senha"
        placeholder="Senha"
        class="class-input-senha"
        required
        autocomplete="current-password"
        >
        
        <button
        type="button"
        id="viewsenha"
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
        <script src="/pages/login.js" defer></script>
        
        `, "Login - GardenHub");
    }
    
    
    
    
    export function cadastro() {
        return render(`
        <link rel="stylesheet" href="/styles/register.css">
        <link rel="stylesheet" href="/styles/reset.css">
        <section class="section-register">

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

            <img
                src="/assets/images/Rectangle 514.svg"
                alt=""
                class="img-register"
            >

            <div class="div-info-register">

            <a href="/" class="a-logo-register">
                <img src="../assets/images/GardenHub.svg" alt="Imagem da tela de registro." class="img-logo-register">
            </a>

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

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Braah+One&display=swap" rel="stylesheet">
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

        <div vw class="enabled">
  <div vw-access-button class="active"></div>
  <div vw-plugin-wrapper>
    <div class="vw-plugin-top-wrapper"></div>
  </div>
</div>

<script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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

    `, "Início - GardenHub");
}


export function suasPlantas(
    plantas,
    chave = "",
    valor = ""
) {
    const linhas = plantas.map(planta => {
        const descricaoCuidados =
            planta.descricaoCuidados ||
            "Nenhuma orientação disponível.";

        const saude = Math.max(0, Math.min(100, Number(planta.saude) || 0));

        let classificacao = "Crítica";
        if (saude >= 80) classificacao = "Excelente";
        else if (saude >= 60) classificacao = "Boa";
        else if (saude >= 40) classificacao = "Regular";

        const imagemPlanta = planta.imagemPlanta
            ? `
                <img
                    src="${escapeHTML(planta.imagemPlanta)}"
                    alt="${escapeHTML(planta.nomePlanta)}"
                    class="gh-plant-image"
                    loading="lazy"
                >
            `
            : `
                <span class="gh-no-image">Sem imagem</span>
            `;

        return `
            <tr>
                <td>${imagemPlanta}</td>
                <td>${escapeHTML(planta.nomePlanta)}</td>
                <td>${escapeHTML(planta.apelidoPlanta || "-")}</td>
                <td>${escapeHTML(planta.tipo)}</td>
                <td>${saude}%</td>
                <td>${classificacao}</td>
                <td>
                    <details>
                        <summary>Ver cuidados</summary>
                        <p>${escapeHTML(descricaoCuidados).replace(/\n/g, "<br>")}</p>
                    </details>
                </td>
                <td>
    <form
        action="/meujardim/suasplantas"
        method="POST"
        class="gh-care-form"
        data-tipo-evento="Regar"
        data-nome-planta="${escapeHTML(planta.nomePlanta)}"
        data-saude-atual="${saude}"
        data-saude-final="${Math.min(100, saude + 15)}"
    >
        <input type="hidden" name="acao" value="cuidar">
        <input type="hidden" name="planta_id" value="${Number(planta.id)}">
        <input type="hidden" name="tipoEvento" value="Regar">

        <button type="submit" class="gh-btn-water">
            💧 Regar
        </button>
    </form>

    <form
        action="/meujardim/suasplantas"
        method="POST"
        class="gh-care-form"
        data-tipo-evento="Cortar"
        data-nome-planta="${escapeHTML(planta.nomePlanta)}"
        data-saude-atual="${saude}"
        data-saude-final="${Math.min(100, saude + 10)}"
    >
        <input type="hidden" name="acao" value="cuidar">
        <input type="hidden" name="planta_id" value="${Number(planta.id)}">
        <input type="hidden" name="tipoEvento" value="Cortar">

        <button type="submit" class="gh-btn-prune">
            ✂️ Podar
        </button>
    </form>
</td>
            </tr>

            <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>
        `;
    }).join("");

    return render(`
        <link rel="stylesheet" href="/styles/reset.css">

        <style>
            /* ========================================
               1. CONFIGURAÇÕES GERAIS
            ======================================== */

            body{
                background-color: #f0f4ec;
            }

            .gh-page {
                max-width: 1100px;
                margin: 0 auto;
                padding: 32px 20px;

                font-family: Arial, sans-serif;
                color: #24352a;
                box-sizing: border-box;
            }

            .gh-page h1,
            .gh-page h2,
            .gh-page h3 {
                margin: 0 0 16px;
            }

            .gh-panel {
                padding: 22px;
                margin: 22px 0;

                background: #fff;
                border: 1px solid #dce7dd;
                border-radius: 14px;
            }

            .gh-page-title{
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #042a12;
                    padding: 25px 0;
                    font-size: 48px;
            }

            .gh-page-subtitle {
                color: #042a12;
                font-size: 24px;
                line-height: 1.3;
                text-align: center;
                margin: 0 auto;
            }

            .gh-highlight {
                color: #628952;
            }

            /* ========================================
               2. NAVBAR
            ======================================== */

            .section-famous-navbar {
                width: 100%;
                min-height: 100px;

                display: flex;
                justify-content: center;
                align-items: center;

                padding: 15px 0;
                box-sizing: border-box;
            }

            .div-navbar {
                width: 100%;
                max-width: 1300px;
                min-height: 70px;

                display: flex;
                align-items: center;
                justify-content: space-between;

                padding: 8px 50px;

                background-color: #285b3b;
                border-radius: 16px;
                box-shadow: 4px 4px 4px #0003;

                box-sizing: border-box;
            }

            .div-navbar img {
                width: 150px;
                max-height: 55px;
                object-fit: contain;
            }

            .nav-btn-navbar {
                display: flex;
                align-items: center;
                gap: 30px;
            }

            .btn-navbar,
            .btn-navbar-x,
            .btn-navbar-p {
                height: 40px;

                display: flex;
                align-items: center;
                justify-content: center;

                color: #fff;
                font-size: 18px;
                text-decoration: none;

                border-radius: 80px;
                transition: 0.2s ease;
                box-sizing: border-box;
            }

            .btn-navbar {
                width: 150px;
            }

            .btn-navbar-x {
                width: 200px;
            }

            .btn-navbar-p {
                width: 100px;
            }

            .btn-navbar:hover,
            .btn-navbar-x:hover,
            .btn-navbar-p:hover {
                color: #042a12;
                background-color: #fff;
            }


            /* ========================================
               3. FORMULÁRIO DE CADASTRO
            ======================================== */

            .gh-form-grid {
                display: grid;
                grid-template-columns: repeat(3, minmax(0, 1fr));
                gap: 15px;

                width: 100%;
            }

            .gh-page input,
            .gh-page select {
                width: 100%;
                min-height: 48px;

                padding: 10px 14px;

                background-color: #fff;
                border: 1px solid #b9cbbd;
                border-radius: 9px;

                font-size: 15px;
                box-sizing: border-box;
                outline: none;
            }

            .gh-page input:focus,
            .gh-page select:focus {
                border-color: #238447;
                box-shadow: 0 0 0 2px #23844720;
            }

            .gh-page input::placeholder {
                color: #89958c;
            }

            .gh-page button {
                min-height: 42px;

                padding: 10px 18px;

                border: none;
                border-radius: 8px;

                background-color: #238447;
                color: #fff;

                font-size: 15px;
                font-weight: 600;

                cursor: pointer;
                transition: 0.2s ease;
            }

            .gh-page button:hover {
                background-color: #1b6b38;
            }

            .gh-page button:disabled {
                opacity: 0.45;
                cursor: not-allowed;
            }

            .gh-primary {
                display: inline-flex;
                align-items: center;
                justify-content: center;

                width: fit-content;
                min-width: 160px;
                min-height: 45px;

                margin-top: 16px;
                padding: 10px 22px;
            }

            #status-questionario {
                margin-top: 12px;
                color: #607366;
                font-size: 14px;
            }


            /* ========================================
               4. ADICIONAR IMAGEM
            ======================================== */

            .gh-upload {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 15px;

                margin-top: 18px;
            }

            .gh-upload input[type="file"] {
                display: none;
            }

            .gh-upload-button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;

                min-height: 42px;
                padding: 10px 18px;

                background-color: #e8f2e9;
                color: #285b3b;

                border: 1px solid #b9cbbd;
                border-radius: 8px;

                font-size: 14px;
                font-weight: 600;

                cursor: pointer;
                transition: 0.2s ease;
            }

            .gh-upload-button:hover {
                background-color: #d7e9d9;
            }

            .gh-upload-button span {
                font-size: 20px;
            }

            #nome-imagem-planta {
                color: #607366;
                font-size: 14px;
                overflow-wrap: anywhere;
            }


            /* ========================================
               5. FORMULÁRIO DE PESQUISA
            ======================================== */

            .gh-search {
                display: flex;
                align-items: center;
                flex-wrap: wrap;
                gap: 10px;

                width: 100%;
            }

            .gh-search select {
                width: 190px;
                max-width: 100%;
            }

            .gh-search input {
                flex: 1;
                min-width: 180px;
            }

            .gh-search button {
                min-width: 100px;
            }

            .gh-search a {
                text-decoration: none;
            }


            /* ========================================
               6. TABELA DE PLANTAS
            ======================================== */

            .gh-table-wrap {
                width: 100%;
                overflow-x: auto;
            }

            .gh-page table {
                width: 100%;
                margin-top: 14px;

                border-collapse: collapse;
            }

            .gh-page th,
            .gh-page td {
                padding: 12px;

                border: 1px solid #dce7dd;

                text-align: left;
                vertical-align: middle;
            }

            .gh-page th {
                background-color: #edf5ee;
                font-weight: 700;
            }

            .gh-page td form {
                margin: 0 0 7px;
            }

            .gh-page td form button {
                min-height: 35px;
                padding: 7px 11px;
                font-size: 13px;
            }

            /* Imagens das plantas */

            .gh-plant-image {
                width: 85px;
                height: 85px;

                display: block;

                object-fit: cover;
                border-radius: 12px;

                border: 1px solid #dce7dd;
            }

            .gh-no-image {
                display: inline-block;

                padding: 8px;

                color: #89958c;
                font-size: 12px;
                white-space: nowrap;
            }


            /* ========================================
               7. MODAL DO QUESTIONÁRIO
            ======================================== */

            .gh-modal {
                width: min(620px, calc(100% - 28px));

                margin: auto;
                padding: 0;

                border: none;
                border-radius: 18px;

                box-shadow: 0 18px 60px #0003;
            }

            .gh-modal::backdrop {
                background-color: #10201699;
            }

            .gh-modal-content {
                padding: 26px;
            }

            .gh-modal-header {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 16px;
            }

            .gh-modal-header h2 {
                margin: 0;
            }

            .gh-close {
                min-width: 38px;
                min-height: 38px;

                padding: 7px 12px !important;

                background-color: #e8eee9 !important;
                color: #24352a !important;
            }

            .gh-close:hover {
                background-color: #dce7dd !important;
            }


            /* ========================================
               8. BARRA DE PROGRESSO
            ======================================== */

            .gh-progress-track {
                height: 9px;
                margin: 18px 0 8px;

                overflow: hidden;

                background-color: #e5eee7;
                border-radius: 20px;
            }

            .gh-progress-fill {
                width: 0;
                height: 100%;

                background-color: #238447;

                transition: width 0.2s ease;
            }

            .gh-progress-label {
                color: #607366;
                font-size: 14px;
            }


            /* ========================================
               9. PERGUNTAS E ALTERNATIVAS
            ======================================== */

            .gh-question {
                margin: 22px 0 14px;

                font-size: 20px;
                font-weight: 700;
            }

            .gh-description {
                margin-bottom: 16px;

                color: #607366;
                line-height: 1.5;
            }

            .gh-options {
                display: grid;
                gap: 10px;
            }

            .gh-option {
                display: flex;
                align-items: center;
                gap: 10px;

                padding: 12px;

                border: 1px solid #dce7dd;
                border-radius: 10px;

                cursor: pointer;
                transition: 0.2s ease;
            }

            .gh-option:hover {
                background-color: #f5faf5;
            }

            .gh-option:has(input:checked) {
                border-color: #238447;
                background-color: #eff8f0;
            }

            .gh-option input {
                width: auto;
                min-height: auto;
                margin: 0;
                padding: 0;
            }


            /* ========================================
               10. BOTÕES DO MODAL
            ======================================== */

            .gh-modal-actions {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 10px;

                margin-top: 24px;
            }

            .gh-secondary {
                background-color: #e8eee9 !important;
                color: #24352a !important;
            }

            .gh-secondary:hover {
                background-color: #dce7dd !important;
            }


            /* ========================================
               11. RESULTADO DA AVALIAÇÃO
            ======================================== */

            .gh-result {
                padding: 18px 0 6px;
                text-align: center;
            }

            .gh-score {
                margin: 12px 0;

                color: #238447;
                font-size: 48px;
                font-weight: 800;
            }

            .gh-error {
                min-height: 20px;
                margin-top: 10px;

                color: #b42318;
            }


            /* ========================================
               12. RESPONSIVIDADE
            ======================================== */

            @media (max-width: 768px) {

                .gh-page {
                    padding: 22px 14px;
                }

                .div-navbar {
                    flex-direction: column;
                    gap: 15px;

                    padding: 14px 18px;
                }

                .nav-btn-navbar {
                    flex-wrap: wrap;
                    justify-content: center;
                    gap: 8px;
                }

                .btn-navbar,
                .btn-navbar-x,
                .btn-navbar-p {
                    width: auto;
                    padding: 0 12px;
                    font-size: 14px;
                }

                .gh-form-grid {
                    grid-template-columns: 1fr;
                    gap: 10px;
                }

                .gh-search {
                    flex-direction: column;
                    align-items: stretch;
                }

                .gh-search select,
                .gh-search input,
                .gh-search button {
                    width: 100%;
                    max-width: 100%;
                }
            }

            @media (max-width: 520px) {

                .gh-panel {
                    padding: 16px;
                }

                .gh-modal-content {
                    padding: 20px;
                }

                .gh-modal-actions {
                    flex-direction: column;
                }

                .gh-modal-actions button {
                    width: 100%;
                }

                .gh-score {
                    font-size: 40px;
                }

                .gh-upload {
                    align-items: flex-start;
                    flex-direction: column;
                }
            }

            #proxima-pergunta{
                background-color: #042a12;
                color: white;
                width: 100px;
                height: 30px;
                border-radius: 10px;
                border:none;
            }

            #voltar-pergunta{
                background-color: #042a12;
                color: white;
                width: 100px;
                height: 30px;
                border-radius: 10px;
                border:none;
            }

            #fechar-modal-saude{
                border:none;
            }

            /* ========================================
   13. ANIMAÇÃO DE CUIDADOS
======================================== */

.gh-care-form button {
    min-width: 100px;
    transition: 0.2s ease;
}

.gh-care-form button:disabled {
    opacity: 0.5;
    cursor: not-allowed;
}

.gh-btn-water {
    background-color: #318acb !important;
}

.gh-btn-water:hover {
    background-color: #206da7 !important;
}

.gh-btn-prune {
    background-color: #7b6848 !important;
}

.gh-btn-prune:hover {
    background-color: #5e4d32 !important;
}


/* MODAL */

.gh-care-modal {
    width: min(420px, calc(100% - 30px));
    margin: auto;
    padding: 0;

    border: none;
    border-radius: 20px;

    background-color: #fff;
    box-shadow: 0 15px 50px #0004;
}

.gh-care-modal::backdrop {
    background-color: #102016a8;
}

.gh-care-content {
    padding: 28px 22px;
    text-align: center;
}

.gh-care-title {
    margin-bottom: 8px;
    color: #285b3b;
    font-size: 23px;
}

.gh-care-description {
    color: #607366;
    font-size: 14px;
    line-height: 1.5;
}

.gh-care-scene {
    position: relative;

    height: 170px;
    margin: 20px 0;

    display: flex;
    align-items: center;
    justify-content: center;

    overflow: hidden;

    background: linear-gradient(
        to bottom,
        #eaf6ff,
        #f5faf5
    );

    border-radius: 16px;
}

.gh-care-plant {
    position: relative;
    z-index: 2;

    font-size: 75px;

    animation: gh-plant-move 1.5s ease-in-out infinite;
}


/* GOTAS DE ÁGUA */

.gh-water-drop {
    position: absolute;
    top: -20px;

    color: #258bd0;
    font-size: 25px;

    opacity: 0;

    animation: gh-water-fall 1.1s linear infinite;
}

.gh-water-drop:nth-child(2) {
    left: 30%;
    animation-delay: 0s;
}

.gh-water-drop:nth-child(3) {
    left: 50%;
    animation-delay: 0.35s;
}

.gh-water-drop:nth-child(4) {
    left: 70%;
    animation-delay: 0.7s;
}


/* PODA */

.gh-scissors {
    position: absolute;
    top: 25px;
    right: 35px;

    z-index: 3;

    font-size: 38px;

    transform-origin: center;

    animation: gh-scissors-move 0.8s ease-in-out infinite;
}

.gh-falling-leaf {
    position: absolute;
    top: 45px;

    font-size: 25px;
    opacity: 0;

    animation: gh-leaf-fall 1.8s ease-in infinite;
}

.gh-falling-leaf:nth-child(3) {
    left: 25%;
    animation-delay: 0.2s;
}

.gh-falling-leaf:nth-child(4) {
    left: 55%;
    animation-delay: 0.8s;
}

.gh-falling-leaf:nth-child(5) {
    left: 75%;
    animation-delay: 1.2s;
}


/* PROGRESSO */

.gh-care-percentage {
    margin: 15px 0 5px;

    color: #238447;
    font-size: 42px;
    font-weight: 800;
}

.gh-care-progress {
    height: 12px;
    margin: 12px 0;

    overflow: hidden;

    background-color: #e5eee7;
    border-radius: 20px;
}

.gh-care-progress-fill {
    width: 0;
    height: 100%;

    background-color: #238447;
    border-radius: 20px;

    transition: width 0.05s linear;
}

.gh-care-status {
    color: #607366;
    font-size: 14px;
}


/* ANIMAÇÕES */

@keyframes gh-water-fall {
    0% {
        transform: translateY(0);
        opacity: 0;
    }

    20% {
        opacity: 1;
    }

    100% {
        transform: translateY(190px);
        opacity: 0;
    }
}

@keyframes gh-plant-move {
    0%, 100% {
        transform: rotate(-3deg);
    }

    50% {
        transform: rotate(3deg);
    }
}

@keyframes gh-scissors-move {
    0%, 100% {
        transform: rotate(-15deg) scale(1);
    }

    50% {
        transform: rotate(15deg) scale(1.15);
    }
}

@keyframes gh-leaf-fall {
    0% {
        transform: translateY(0) rotate(0deg);
        opacity: 0;
    }

    20% {
        opacity: 1;
    }

    100% {
        transform: translateY(130px) rotate(220deg);
        opacity: 0;
    }
}
        </style>


        <main class="gh-page">

            <!-- NAVBAR -->

            <div class="section-famous-navbar">
                <div class="div-navbar">

                    <a href="/home">
                        <img src="/assets/images/logo-branco.svg" alt="GardenHub">
                    </a>

                    <nav class="nav-btn-navbar">

                        <a href="/meujardim/explorar" class="btn-navbar-x">
                            Conhecer Plantas
                        </a>

                        <a href="/meujardim/suasplantas" class="btn-navbar">
                            Meu Jardim
                        </a>

                        <a href="/perfil" class="btn-navbar-p">
                            Perfil
                        </a>

                    </nav>
                </div>
            </div>


            <h1 class="gh-page-title">Meu Jardim</h1>
            <p class="gh-page-subtitle">
                Seu cantinho verde,<br>
                <span class="gh-highlight">crescendo</span> com você no 
                <span class="gh-highlight">GardenHub</span>
            </p>


            <!-- CADASTRAR PLANTA -->

            <section class="gh-panel">

                <h2>Adicionar planta</h2>

                <p>
                    Preencha as informações da planta e responda ao questionário
                    para calcular sua saúde.
                </p>

                <form
                    id="form-cadastrar-planta"
                    method="POST"
                    action="/meujardim/suasplantas"
                    enctype="multipart/form-data"
                >

                    <div class="gh-form-grid">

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

                    </div>


                    <!-- ADICIONAR IMAGEM -->

                    <div class="gh-upload">

                        <label
                            for="imagem-planta"
                            class="gh-upload-button"
                        >
                            <span>＋</span>
                            Adicionar imagem
                        </label>

                        <input
                            type="file"
                            name="imagemPlanta"
                            id="imagem-planta"
                            accept="image/jpeg,image/png,image/webp,image/gif"
                        >

                        <span id="nome-imagem-planta">
                            Nenhuma imagem selecionada
                        </span>

                    </div>


                    <!-- RESPOSTAS DO QUESTIONÁRIO -->

                    <input type="hidden" name="iluminacao" id="resposta-iluminacao">
                    <input type="hidden" name="rega" id="resposta-rega">
                    <input type="hidden" name="folhas" id="resposta-folhas">
                    <input type="hidden" name="pragas" id="resposta-pragas">
                    <input type="hidden" name="solo" id="resposta-solo">


                    <button
                        type="button"
                        class="gh-primary"
                        id="abrir-questionario"
                    >
                        Calcular Saúde
                    </button>

                    <p id="status-questionario" aria-live="polite">
                        Responda às cinco perguntas para cadastrar a planta.
                    </p>

                </form>

            </section>


            <!-- PESQUISAR PLANTAS -->

            <section class="gh-panel">

                <h2>Pesquisar plantas</h2>

                <form
                    method="GET"
                    action="/meujardim/suasplantas"
                    class="gh-search"
                >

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
                        placeholder="Digite sua pesquisa"
                        required
                    >

                    <button type="submit">
                        Pesquisar
                    </button>

                    <a href="/meujardim/suasplantas">
                        <button type="button" class="gh-secondary">
                            Limpar filtro
                        </button>
                    </a>

                </form>

            </section>


            <!-- MINHAS PLANTAS -->

            <section class="gh-panel">

                <h2>Minhas plantas</h2>

                <div class="gh-table-wrap">

                    <table>

                        <thead>
                            <tr>
                                <th>Imagem</th>
                                <th>Nome</th>
                                <th>Apelido</th>
                                <th>Tipo</th>
                                <th>Saúde</th>
                                <th>Classificação</th>
                                <th>Cuidados</th>
                                <th>Ações</th>
                            </tr>
                        </thead>

                        <tbody>
                            ${linhas || `
                                <tr>
                                    <td colspan="8">
                                        Nenhuma planta encontrada.
                                    </td>
                                </tr>
                            `}
                        </tbody>

                    </table>

                </div>

            </section>

        </main>


        <!-- MODAL DO QUESTIONÁRIO -->

        <dialog
            class="gh-modal"
            id="modal-saude-planta"
            aria-labelledby="titulo-modal-saude"
        >

            <div class="gh-modal-content">

                <div class="gh-modal-header">

                    <h2 id="titulo-modal-saude">
                        Avaliação de saúde
                    </h2>

                    <button
                        type="button"
                        class="gh-close"
                        id="fechar-modal-saude"
                        aria-label="Fechar questionário"
                    >
                        ✕
                    </button>

                </div>


                <div id="conteudo-questionario">

                    <div class="gh-progress-track" aria-hidden="true">
                        <div
                            class="gh-progress-fill"
                            id="progresso-questionario"
                        ></div>
                    </div>

                    <p
                        class="gh-progress-label"
                        id="texto-progresso"
                    ></p>

                    <div id="pergunta-atual"></div>

                    <p
                        class="gh-error"
                        id="erro-questionario"
                        role="alert"
                    ></p>

                    <div class="gh-modal-actions">

                        <button
                            type="button"
                            class="gh-secondary"
                            id="voltar-pergunta"
                        >
                            Voltar
                        </button>

                        <button
                            type="button"
                            id="proxima-pergunta"
                        >
                            Próxima
                        </button>

                    </div>

                </div>


                <div id="resultado-questionario" hidden></div>

            </div>

        </dialog>
        
        <!-- MODAL DE ANIMAÇÃO DOS CUIDADOS -->

<dialog
    class="gh-care-modal"
    id="modal-cuidado-planta"
    aria-labelledby="titulo-cuidado"
>
    <div class="gh-care-content">

        <h2 class="gh-care-title" id="titulo-cuidado">
            Cuidando da sua planta
        </h2>

        <p class="gh-care-description" id="descricao-cuidado">
            Sua planta está recebendo cuidados!
        </p>

        <div class="gh-care-scene" id="cena-cuidado">

            <div class="gh-care-plant" id="icone-planta">
                🪴
            </div>

        </div>

        <div class="gh-care-percentage" id="porcentagem-cuidado">
            0%
        </div>

        <div class="gh-care-progress">
            <div
                class="gh-care-progress-fill"
                id="barra-cuidado"
            ></div>
        </div>

        <p
            class="gh-care-status"
            id="status-cuidado"
            aria-live="polite"
        >
            Preparando os cuidados...
        </p>

    </div>
</dialog>
<script>
(() => {

    const form = document.getElementById("form-cadastrar-planta");
    const modal = document.getElementById("modal-saude-planta");

    const abrir = document.getElementById("abrir-questionario");
    const fechar = document.getElementById("fechar-modal-saude");

    const perguntaAtual = document.getElementById("pergunta-atual");

    const progresso = document.getElementById("progresso-questionario");
    const textoProgresso = document.getElementById("texto-progresso");

    const erro = document.getElementById("erro-questionario");

    const voltar = document.getElementById("voltar-pergunta");
    const proxima = document.getElementById("proxima-pergunta");

    const conteudo = document.getElementById("conteudo-questionario");
    const resultado = document.getElementById("resultado-questionario");

    const status = document.getElementById("status-questionario");


    /* ========================================
       1. SELEÇÃO DA IMAGEM
    ======================================== */

    const inputImagem = document.getElementById("imagem-planta");
    const nomeImagem = document.getElementById("nome-imagem-planta");

    inputImagem.addEventListener("change", () => {

        if (inputImagem.files.length > 0) {
            nomeImagem.textContent = inputImagem.files[0].name;
        } else {
            nomeImagem.textContent = "Nenhuma imagem selecionada";
        }

    });


    /* ========================================
       2. PERGUNTAS DO QUESTIONÁRIO
    ======================================== */

    const perguntas = [

        {
            campo: "iluminacao",
            titulo: "1. Como está a iluminação da planta?",
            descricao: "Boa parte das plantas prefere iluminação indireta forte, perto de uma janela. Algumas espécies, como cactos e suculentas, podem precisar de sol direto.",
            opcoes: [
                ["20", "Recebe iluminação adequada"],
                ["15", "Recebe boa iluminação, mas poderia melhorar"],
                ["10", "Recebe pouca iluminação"],
                ["5", "Quase não recebe iluminação"],
                ["0", "Não recebe iluminação adequada"]
            ]
        },

        {
            campo: "rega",
            titulo: "2. Como está a frequência de rega?",
            descricao: "Cada planta tem sua necessidade. Antes de regar, verifique a umidade do solo; excesso de água pode apodrecer as raízes e a falta pode ressecar a planta.",
            opcoes: [
                ["20", "Recebe água na quantidade adequada"],
                ["15", "Às vezes recebe água em excesso ou em falta"],
                ["10", "A rega é irregular"],
                ["5", "Frequentemente recebe água em excesso ou em falta"],
                ["0", "Está muito seca ou encharcada"]
            ]
        },

        {
            campo: "folhas",
            titulo: "3. Como estão as folhas da planta?",
            descricao: "Folhas verdes e firmes costumam indicar boas condições. Folhas amareladas, secas ou manchadas podem indicar problemas de rega, iluminação ou pragas.",
            opcoes: [
                ["20", "Verdes e saudáveis"],
                ["15", "Apresentam pequenas alterações"],
                ["10", "Algumas folhas estão amareladas"],
                ["5", "Muitas folhas estão secas ou amareladas"],
                ["0", "A maioria das folhas está deteriorada"]
            ]
        },

        {
            campo: "pragas",
            titulo: "4. A planta apresenta sinais de pragas?",
            descricao: "Observe a presença de pulgões, cochonilhas (pequenos pontos brancos semelhantes a algodão) ou ácaros (teias finas).",
            opcoes: [
                ["20", "Não apresenta sinais de pragas"],
                ["15", "Apresenta pequenos sinais suspeitos"],
                ["10", "Existem alguns insetos ou manchas suspeitas"],
                ["5", "Apresenta infestação visível"],
                ["0", "Está bastante afetada por pragas"]
            ]
        },

        {
            campo: "solo",
            titulo: "5. Como está a condição do solo?",
            descricao: "O solo deve ser fofo, ter umidade equilibrada e boa drenagem. Vasos com furos ajudam a evitar o acúmulo de água.",
            opcoes: [
                ["20", "Solo saudável e bem drenado"],
                ["15", "Solo em boas condições, com pequenas alterações"],
                ["10", "Solo compactado ou com drenagem irregular"],
                ["5", "Solo muito seco ou encharcado"],
                ["0", "Solo em péssimas condições"]
            ]
        }

    ];


    const respostas = {};

    let indice = 0;


    /* ========================================
       3. SALVAR RESPOSTAS
    ======================================== */

    function salvarResposta(campo, valor) {

        respostas[campo] = valor;

        const hidden = document.getElementById("resposta-" + campo);

        if (hidden) {
            hidden.value = valor;
        }

    }


    /* ========================================
       4. MOSTRAR PERGUNTA
    ======================================== */

    function mostrarPergunta() {

        const pergunta = perguntas[indice];

        const selecionada = respostas[pergunta.campo] ?? "";

        conteudo.hidden = false;
        resultado.hidden = true;

        textoProgresso.textContent =
            "Pergunta " + (indice + 1) + " de " + perguntas.length;

        progresso.style.width =
            (((indice + 1) / perguntas.length) * 100) + "%";

        perguntaAtual.innerHTML = "";

        const titulo = document.createElement("h3");
        titulo.className = "gh-question";
        titulo.textContent = pergunta.titulo;

        const descricao = document.createElement("p");
        descricao.className = "gh-description";
        descricao.textContent = pergunta.descricao;

        const opcoes = document.createElement("div");
        opcoes.className = "gh-options";


        pergunta.opcoes.forEach(([valor, texto]) => {

            const label = document.createElement("label");
            label.className = "gh-option";

            const radio = document.createElement("input");

            radio.type = "radio";
            radio.name = "resposta-modal";
            radio.value = valor;
            radio.checked = selecionada === valor;

            radio.addEventListener("change", () => {

                salvarResposta(pergunta.campo, valor);

                erro.textContent = "";

            });

            const span = document.createElement("span");
            span.textContent = texto;

            label.append(radio, span);

            opcoes.append(label);

        });


        perguntaAtual.append(titulo, descricao, opcoes);

        voltar.disabled = indice === 0;

        proxima.textContent =
            indice === perguntas.length - 1
                ? "Ver resultado"
                : "Próxima";

        erro.textContent = "";

    }


    /* ========================================
       5. MOSTRAR RESULTADO
    ======================================== */

    function mostrarResultado() {

        const total = perguntas.reduce((soma, pergunta) => {

            return soma + Number(respostas[pergunta.campo] ?? 0);

        }, 0);


        let classificacao = "Crítica";

        let mensagem = "Sua planta precisa de atenção especial.";


        if (total >= 80) {

            classificacao = "Excelente";

            mensagem =
                "Sua planta apresenta ótimos indicadores de saúde.";

        } else if (total >= 60) {

            classificacao = "Boa";

            mensagem =
                "Sua planta está bem, mas ainda pode melhorar.";

        } else if (total >= 40) {

            classificacao = "Regular";

            mensagem =
                "Alguns cuidados precisam ser ajustados.";

        }


        conteudo.hidden = true;
        resultado.hidden = false;

        resultado.innerHTML =

            '<div class="gh-result">' +

                '<p>Resultado da avaliação</p>' +

                '<div class="gh-score">' +
                    total + '/100' +
                '</div>' +

                '<h3>' + classificacao + '</h3>' +

                '<p>' + mensagem + '</p>' +

                '<p>Confira as respostas antes de cadastrar sua planta.</p>' +

            '</div>' +

            '<div class="gh-modal-actions">' +

                '<button type="button" class="gh-secondary" id="editar-respostas">' +
                    'Revisar respostas' +
                '</button>' +

                '<button type="button" id="confirmar-cadastro">' +
                    'Confirmar e cadastrar planta' +
                '</button>' +

            '</div>';


        document
            .getElementById("editar-respostas")
            .addEventListener("click", () => {

                indice = perguntas.length - 1;

                mostrarPergunta();

            });


        document
            .getElementById("confirmar-cadastro")
            .addEventListener("click", () => {

                const faltando = perguntas.some(pergunta =>

                    !["0", "5", "10", "15", "20"].includes(
                        respostas[pergunta.campo]
                    )

                );


                if (faltando) {

                    indice = perguntas.findIndex(pergunta =>

                        !["0", "5", "10", "15", "20"].includes(
                            respostas[pergunta.campo]
                        )

                    );

                    mostrarPergunta();

                    return;

                }


                perguntas.forEach(pergunta => {

                    document.getElementById(
                        "resposta-" + pergunta.campo
                    ).value = respostas[pergunta.campo];

                });


                status.textContent =
                    "Questionário concluído. Cadastrando planta...";

                form.requestSubmit();

            });

    }


    /* ========================================
       6. ABRIR QUESTIONÁRIO
    ======================================== */

    abrir.addEventListener("click", () => {

        if (!form.reportValidity()) return;

        if (perguntas.every(pergunta =>

            ["0", "5", "10", "15", "20"].includes(
                respostas[pergunta.campo]
            )

        )) {

            mostrarResultado();

        } else {

            mostrarPergunta();

        }

        if (!modal.open) {
            modal.showModal();
        }

    });


    /* ========================================
       7. FECHAR QUESTIONÁRIO
    ======================================== */

    fechar.addEventListener("click", () => modal.close());

    modal.addEventListener("click", evento => {

        if (evento.target === modal) {
            modal.close();
        }

    });


    /* ========================================
       8. VOLTAR PERGUNTA
    ======================================== */

    voltar.addEventListener("click", () => {

        if (indice > 0) {

            indice--;

            mostrarPergunta();

        }

    });


    /* ========================================
       9. PRÓXIMA PERGUNTA
    ======================================== */

    proxima.addEventListener("click", () => {

        const pergunta = perguntas[indice];

        if (!["0", "5", "10", "15", "20"].includes(
            respostas[pergunta.campo]
        )) {

            erro.textContent =
                "Selecione uma opção para continuar.";

            return;

        }


        if (indice < perguntas.length - 1) {

            indice++;

            mostrarPergunta();

        } else {

            mostrarResultado();

        }

    });


    /* ========================================
       10. VALIDAR ENVIO DO CADASTRO
    ======================================== */

    form.addEventListener("submit", evento => {

        const todasRespondidas = perguntas.every(pergunta => {

            const campo = document.getElementById(
                "resposta-" + pergunta.campo
            );

            return campo && ["0", "5", "10", "15", "20"].includes(
                campo.value
            );

        });


        if (!todasRespondidas) {

            evento.preventDefault();

            status.textContent =
                "Conclua o questionário de saúde antes de cadastrar.";

        }

    });


    /* ========================================
       11. ELEMENTOS DO MODAL DE CUIDADOS
    ======================================== */

    const modalCuidado = document.getElementById(
        "modal-cuidado-planta"
    );

    const tituloCuidado = document.getElementById(
        "titulo-cuidado"
    );

    const descricaoCuidado = document.getElementById(
        "descricao-cuidado"
    );

    const cenaCuidado = document.getElementById(
        "cena-cuidado"
    );

    const porcentagemCuidado = document.getElementById(
        "porcentagem-cuidado"
    );

    const barraCuidado = document.getElementById(
        "barra-cuidado"
    );

    const statusCuidado = document.getElementById(
        "status-cuidado"
    );


    /* ========================================
       12. ANIMAÇÃO DE REGAR E PODAR
    ======================================== */

    document.querySelectorAll(".gh-care-form").forEach(formCuidado => {

        formCuidado.addEventListener("submit", evento => {

            evento.preventDefault();

            if (formCuidado.dataset.animando === "true") {
                return;
            }

            formCuidado.dataset.animando = "true";


            const tipoEvento = formCuidado.dataset.tipoEvento;

            const nomePlanta = formCuidado.dataset.nomePlanta;

            const saudeAtual = Math.max(
                0,
                Math.min(100, Number(formCuidado.dataset.saudeAtual) || 0)
            );

            const saudeFinal = Math.max(
                saudeAtual,
                Math.min(100, Number(formCuidado.dataset.saudeFinal) || saudeAtual)
            );


            // Impede cliques duplicados.

            document.querySelectorAll(".gh-care-form button").forEach(botao => {
                botao.disabled = true;
            });


            // ========================================
            // REGAR
            // ========================================

            if (tipoEvento === "Regar") {

                tituloCuidado.textContent = "Regando sua planta";

                descricaoCuidado.textContent =
                    nomePlanta + " está recebendo água!";

                cenaCuidado.innerHTML =
                    '<div class="gh-care-plant">🪴</div>' +
                    '<span class="gh-water-drop">💧</span>' +
                    '<span class="gh-water-drop">💧</span>' +
                    '<span class="gh-water-drop">💧</span>';

                statusCuidado.textContent =
                    "As gotinhas estão hidratando sua planta...";

            }


            // ========================================
            // PODAR
            // ========================================

            if (tipoEvento === "Cortar") {

                tituloCuidado.textContent = "Podando sua planta";

                descricaoCuidado.textContent =
                    "Removendo folhas e partes danificadas de " +
                    nomePlanta + ".";

                cenaCuidado.innerHTML =
                    '<div class="gh-care-plant">🪴</div>' +
                    '<span class="gh-scissors">✂️</span>' +
                    '<span class="gh-falling-leaf">🍃</span>' +
                    '<span class="gh-falling-leaf">🍃</span>' +
                    '<span class="gh-falling-leaf">🍃</span>';

                statusCuidado.textContent =
                    "Removendo folhas para estimular o crescimento...";

            }


            // ========================================
            // ABRIR MODAL
            // ========================================

            porcentagemCuidado.textContent =
                saudeAtual + "%";

            barraCuidado.style.width =
                saudeAtual + "%";

            modalCuidado.showModal();


            // ========================================
            // AUMENTAR SAÚDE GRADUALMENTE
            // ========================================

            const duracao = 3000;

            const inicio = Date.now();

            const intervalo = setInterval(() => {

                const tempoDecorrido = Date.now() - inicio;

                const progressoAnimacao = Math.min(
                    tempoDecorrido / duracao,
                    1
                );

                const saudeAtualizada = Math.round(

                    saudeAtual +
                    (saudeFinal - saudeAtual) * progressoAnimacao

                );


                porcentagemCuidado.textContent =
                    saudeAtualizada + "%";

                barraCuidado.style.width =
                    saudeAtualizada + "%";


                // ========================================
                // FINALIZAR ANIMAÇÃO
                // ========================================

                if (progressoAnimacao >= 1) {

                    clearInterval(intervalo);

                    porcentagemCuidado.textContent =
                        saudeFinal + "%";

                    barraCuidado.style.width =
                        saudeFinal + "%";


                    if (tipoEvento === "Regar") {

                        statusCuidado.textContent =
                            "Planta regada com sucesso!";

                    } else {

                        statusCuidado.textContent =
                            "Poda concluída com sucesso!";

                    }


                    // Aguarda um instante para mostrar o resultado.
                    // Depois envia o formulário à rota POST existente.

                    setTimeout(() => {

                        HTMLFormElement.prototype.submit.call(
                            formCuidado
                        );

                    }, 700);

                }

            }, 30);

        });

    });

})();
</script>
        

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

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>
    `;

    const cardsRecomendadas = recomendadas.map(p => montarCard(p, true)).join("");
    const cardsTodas = plantas.map(p => montarCard(p, false)).join("");

    return render(`
        <link rel="stylesheet" href="/styles/reset.css">
        <link rel="stylesheet" href="/styles/famous.css">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Braah+One&display=swap" rel="stylesheet">

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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

            <section class="section-footer">
        <div class="div-img-logo-footer">
            <a href="/">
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
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Braah+One&display=swap" rel="stylesheet">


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

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>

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

                    <a href="/meujardim/suasplantas" class="btn-navbar">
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
                        href="/meujardim/suasplantas"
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

                    <a href="/meujardim/suasplantas" class="a-footer">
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



export function admin(
    dados = {},
    recentes = [],
    usuarioAtualId = null
) {

    const totalPlantas = Number(dados.plantas) || 0;
    const totalUsuarios = Number(dados.usuarios) || 0;
    const totalPosts = Number(dados.posts) || 0;


    /* ========================================
       1. INDICADORES DO DASHBOARD
    ======================================== */

    const linhas = recentes.map(registro => {

        let rotaExcluir = "";

        if (registro.tipo === "Planta") {
            rotaExcluir = "/admin/plantas/excluir";
        } else if (registro.tipo === "Usuário") {
            rotaExcluir = "/admin/usuarios/excluir";
        } else if (registro.tipo === "Post") {
            rotaExcluir = "/admin/posts/excluir";
        }

        // Impede que o administrador exclua a própria conta.
        const ehProprioUsuario =
            registro.tipo === "Usuário" &&
            Number(registro.id) === Number(usuarioAtualId);

        const botaoExcluir = ehProprioUsuario
            ? `
                <span class="admin-sem-exclusao">
                    Conta atual
                </span>
            `
            : `
                <form
                    action="${rotaExcluir}"
                    method="POST"
                    onsubmit="return confirm('Deseja realmente excluir este registro?')"
                >

                    <input
                        type="hidden"
                        name="id"
                        value="${escapeHTML(registro.id)}"
                    >

                    <button
                        type="submit"
                        class="btn-excluir-admin"
                        aria-label="Excluir registro"
                        title="Excluir registro"
                    >
                        <img
                            src="/assets/icons/icon-delete.svg"
                            alt="Excluir"
                        >
                    </button>

                </form>
            `;


        return `
            <div class="linha-cadastro-recente">

                <p title="${escapeHTML(registro.nome ?? "")}">
                    ${escapeHTML(registro.nome ?? "Sem nome")}
                </p>

                <p>
                    ${escapeHTML(registro.tipo)}
                </p>

                <p>
                    ${escapeHTML(registro.nomeUsuario ?? "Usuário")}
                </p>

                <p>
                    ${escapeHTML(registro.data ?? "—")}
                </p>

                <div class="admin-acao-recente">
                    ${botaoExcluir}
                </div>

            </div>
        `;

    }).join("");


    /* ========================================
       2. HTML DO PAINEL
    ======================================== */

    return render(`

        <link
            rel="stylesheet"
            href="/styles/reset.css"
        >

        <link
            rel="stylesheet"
            href="/styles/admin.css"
        >

        <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
<script>
  new window.VLibras.Widget('https://vlibras.gov.br/app') position('L');
</script>



        <!-- CONTEÚDO ADMINISTRATIVO -->

        <section class="section-info-admin">


            <!-- MENU LATERAL -->

            <div class="div-left-dados-admin">

                <div class="div-img-perfil-admin">

                    <img
                        src="/assets/icons/admin.png"
                        alt="Perfil do administrador"
                        class="img-perdil-admin"
                    >

                </div>


                <div class="div-conjunto-abas-admin">

                    <a
                        href="#dashboard"
                        class="div-pages-admin"
                    >

                        <img
                            src="/assets/icons/icon-dashboard-verde.svg"
                            alt=""
                            class="icon-dashboard"
                        >

                        <p class="p-pages-admin">
                            Dashboard
                        </p>

                    </a>


                    <a
                        href="#recentes"
                        class="div-pages-admin"
                    >

                        <img
                            src="/assets/icons/icon-plantas-verde.svg"
                            alt=""
                            class="icon-plantas"
                        >

                        <p class="p-pages-admin">
                            Plantas
                        </p>

                    </a>


                    <a
                        href="#recentes"
                        class="div-pages-admin"
                    >

                        <img
                            src="/assets/icons/icon-users-verde.svg"
                            alt=""
                            class="icon-users"
                        >

                        <p class="p-pages-admin">
                            Usuários
                        </p>

                    </a>


                    <a
                        href="#recentes"
                        class="div-pages-admin"
                    >

                        <img
                            src="/assets/icons/icon-posts-verde.svg"
                            alt=""
                            class="icon-posts"
                        >

                        <p class="p-pages-admin">
                            Posts
                        </p>

                    </a>

                </div>

            </div>


            <!-- PAINEL DIREITO -->

            <div class="div-right-dados-admin" id="dashboard">


                <!-- INDICADORES -->

                <div class="div-dashboard">


                    <!-- PLANTAS -->

                    <div class="div-info-dashboard">

                        <div class="div-infotop-menu-dashboard">

                            <p>
                                ${totalPlantas.toLocaleString("pt-BR")}
                            </p>

                            <img
                                src="/assets/icons/icon-planta-menu-dashboard.svg"
                                alt=""
                            >

                        </div>


                        <div class="div-infobottom-menu-dashboard">

                            <p>Plantas</p>

                            <p>Cadastradas</p>

                        </div>

                    </div>


                    <!-- USUÁRIOS -->

                    <div class="div-info-dashboard">

                        <div class="div-infotop-menu-dashboard">

                            <p>
                                ${totalUsuarios.toLocaleString("pt-BR")}
                            </p>

                            <img
                                src="/assets/icons/icon-user-menu-dashboard.svg"
                                alt=""
                            >

                        </div>


                        <div class="div-infobottom-menu-dashboard">

                            <p>Usuários</p>

                            <p>Cadastrados</p>

                        </div>

                    </div>


                    <!-- POSTS -->

                    <div class="div-info-dashboard">

                        <div class="div-infotop-menu-dashboard">

                            <p>
                                ${totalPosts.toLocaleString("pt-BR")}
                            </p>

                            <img
                                src="/assets/icons/icon-post-menu-dashboard.svg"
                                alt=""
                            >

                        </div>


                        <div class="div-infobottom-menu-dashboard">

                            <p>Posts</p>

                            <p>Realizados</p>

                        </div>

                    </div>


                    <!-- ADMINISTRADOR -->

                    <div
                        class="div-info-dashboard"
                        id="prioritario"
                    >

                        <p>Painel do</p>

                        <p>Administrador</p>

                    </div>

                </div>


                <!-- CADASTROS RECENTES -->

                <p
                    class="p-frase-admin"
                    id="recentes"
                >
                    Adicionados recentemente
                </p>


                <div class="div-cadastros-recentes">


                    <!-- CABEÇALHO -->

                    <div class="linha-titulo-cadastro-recente">

                        <p>NOME</p>

                        <p>TIPO</p>

                        <p>USUÁRIO</p>

                        <p>DATA</p>

                        <p>AÇÕES</p>

                    </div>


                    <!-- REGISTROS DO BANCO -->

                    ${
                        linhas ||
                        `
                            <div class="admin-sem-registros">
                                Nenhum cadastro encontrado.
                            </div>
                        `
                    }

                </div>


                <!-- SAIR -->

                <form
                    action="/logout"
                    method="POST"
                    class="admin-form-sair"
                    onsubmit="return confirm('Deseja sair da sua conta?')"
                >

                    <button type="submit">
                        Sair da conta
                    </button>

                </form>

            </div>

        </section>


        <!-- AJUSTES COMPLEMENTARES -->

        <style>

            .admin-acao-recente {
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .admin-acao-recente form {
                margin: 0;
            }

            .btn-excluir-admin {
                display: flex;
                align-items: center;
                justify-content: center;
                background: transparent;
                border: none;
                padding: 5px;
                cursor: pointer;
            }

            .btn-excluir-admin img {
                width: 20px;
                height: 20px;
                object-fit: contain;
            }

            .admin-sem-exclusao {
                font-size: 12px;
                color: #888;
            }

            .admin-sem-registros {
                padding: 25px;
                text-align: center;
                color: #777;
            }

            .admin-form-sair {
                margin-top: 25px;
                display: flex;
                justify-content: flex-end;
            }

            .admin-form-sair button {
                padding: 10px 20px;
                border: none;
                border-radius: 8px;
                background: #527e5e;
                color: white;
                cursor: pointer;
            }

        </style>

    `, "Painel Administrativo - GardenHub");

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
        <link rel="stylesheet" href="/styles/404.css">

        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

        <link href="https://fonts.googleapis.com/css2?family=Braah+One&display=swap" rel="stylesheet">

        <section class="section-404">

            <div class="div-erro-404">
                <p class="p-erro-404-1">ERRO 404</p>
            </div>

            <div class="div-img-404">
                <img
                    src="/assets/images/img-toalinha-404.svg"
                    alt="Ilustração da página não encontrada"
                >
            </div>

            <div class="div-erro-404">
                <p class="p-erro-404-2">ERRO 404</p>
            </div>

        </section>

    `, "404 - GardenHub");
}
