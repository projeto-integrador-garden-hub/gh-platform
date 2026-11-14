import { pool } from "../database/db.js";
import * as view from "../views/views.js";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";

//O que falta ainda => rota admin(cadastro), explorar, como eu faço para funcionar os botões de regar e cortar, como eu faço para funcionar o feed, como eu faço para funcionar o perfil, como eu faço para funcionar as configurações do perfil, como eu faço para funcionar a dashboard do admin, como eu faço para funcionar o relatorio do admin

const sessoes = new Map();

const COOKIE_NAME = "gardenhub_session";
function gerarCuidadosPlanta(nomePlanta) {

    const nome = nomePlanta
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase()
        .trim();

    const catalogo = {

        "costela de adao": `
Iluminação: prefere luz indireta abundante.
Rega: regue quando os primeiros centímetros do solo estiverem secos.
Solo: utilize substrato rico em matéria orgânica e bem drenado.
Temperatura: prefere ambientes quentes e úmidos.
`,

        "jiboia": `
Iluminação: adapta-se à meia-sombra e à luz indireta.
Rega: regue quando a superfície do solo começar a secar.
Solo: utilize substrato leve e bem drenado.
Temperatura: prefere ambientes amenos e quentes.
`,

        "cacto": `
Iluminação: geralmente precisa de bastante luz solar.
Rega: regue somente quando o substrato estiver completamente seco.
Solo: utilize substrato arenoso e com excelente drenagem.
Temperatura: geralmente prefere ambientes quentes.
`,

        "suculenta": `
Iluminação: necessita de bastante luminosidade.
Rega: regue quando o substrato estiver completamente seco.
Solo: utilize substrato próprio para suculentas.
Temperatura: prefere ambientes bem iluminados e ventilados.
`,

        "espada de sao jorge": `
Iluminação: adapta-se à luz indireta e também a ambientes com meia-sombra.
Rega: regue quando o solo estiver seco.
Solo: utilize substrato bem drenado.
Temperatura: adapta-se a diferentes temperaturas, evitando frio intenso.
`,

        "samambaia": `
Iluminação: prefere luz indireta e ambientes sombreados.
Rega: mantenha o solo levemente úmido, sem encharcar.
Solo: utilize substrato rico em matéria orgânica.
Temperatura: prefere ambientes úmidos e ventilados.
`,

        "manjericao": `
Iluminação: precisa de bastante luz solar, preferencialmente algumas horas de sol direto.
Rega: mantenha o solo levemente úmido.
Solo: utilize substrato fértil e bem drenado.
Temperatura: prefere ambientes quentes.
`,

        "rosa": `
Iluminação: necessita de boa luminosidade e várias horas de sol.
Rega: mantenha o solo úmido, sem encharcar.
Solo: utilize solo fértil e bem drenado.
Temperatura: desenvolve-se melhor em ambientes com boa ventilação.
`

    };

    return catalogo[nome] || `
Iluminação: verifique a necessidade de luz específica dessa espécie.
Rega: observe a umidade do solo antes de regar.
Solo: utilize substrato adequado à espécie e com boa drenagem.
Temperatura: consulte as condições ideais para essa planta.
`;
}


function lerCookie(req, nome) {
    const cookies = req.headers.cookie || "";

    const cookie = cookies
        .split(";")
        .map(item => item.trim())
        .find(item => item.startsWith(`${nome}=`));

    return cookie
        ? decodeURIComponent(cookie.slice(nome.length + 1))
        : null;
}

function criarSessao(res, usuarioId) {
    const token = randomUUID();

    sessoes.set(token, usuarioId);

    res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=${encodeURIComponent(token)}; HttpOnly; SameSite=Lax; Path=/; Max-Age=86400`
    );
}

function encerrarSessao(req, res) {
    const token = lerCookie(req, COOKIE_NAME);

    if (token) {
        sessoes.delete(token);
    }

    res.setHeader(
        "Set-Cookie",
        `${COOKIE_NAME}=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0`
    );
}

function obterUsuarioId(req) {
    const token = lerCookie(req, COOKIE_NAME);

    return token ? sessoes.get(token) ?? null : null;
}



function enviarHTML(res, html, status = 200) {
    if (res.writableEnded) return;

    res.writeHead(status, {
        "Content-Type": "text/html; charset=UTF-8"
    });

    return res.end(html);
}

function enviarTexto(res, mensagem, status = 200) {
    if (res.writableEnded) return;

    res.writeHead(status, {
        "Content-Type": "text/plain; charset=UTF-8"
    });

    return res.end(mensagem);
}

function redirecionar(res, destino, status = 302) {
    if (res.writableEnded) return;

    res.writeHead(status, {
        Location: destino
    });

    return res.end();
}



async function lerFormulario(req) {
    let corpo = "";

    for await (const parte of req) {
        corpo += parte.toString();

        if (corpo.length > 1_000_000) {
            throw new Error(
                "O formulário ultrapassou o limite permitido."
            );
        }
    }

    return new URLSearchParams(corpo);
}

function limparTexto(valor) {
    return String(valor ?? "").trim();
}


async function obterUsuario(req) {
    const usuarioId = obterUsuarioId(req);

    if (!usuarioId) {
        return null;
    }

    const [usuarios] = await pool.query(
        `
        SELECT
            id,
            nome,
            email,
            admin
        FROM usuario
        WHERE id = ?
        LIMIT 1
        `,
        [usuarioId]
    );

    return usuarios[0] ?? null;
}

function exigirLogin(res, usuario) {
    if (!usuario) {
        redirecionar(res, "/login");
        return false;
    }

    return true;
}

function exigirAdmin(res, usuario) {
    if (!exigirLogin(res, usuario)) {
        return false;
    }

    if (Number(usuario.admin) !== 1) {
        enviarHTML(
            res,
            view.errorPage(
                "Acesso negado",
                "Você não possui permissão para acessar esta área."
            ),
            403
        );

        return false;
    }

    return true;
}


export async function routes(req, res) {

    try {

        const url = new URL(
            req.url,
            `http://${req.headers.host || "localhost"}`
        );

        const caminho = url.pathname;
        const metodo = req.method;



        if (metodo === "GET" && caminho === "/") {
            return enviarHTML(res, view.home());
        }



        if (metodo === "GET" && caminho === "/cadastro") {
            return enviarHTML(res, view.cadastro());
        }

        if (metodo === "POST" && caminho === "/cadastro") {

            const dados = await lerFormulario(req);

            const nome = limparTexto(dados.get("nome"));
            const email = limparTexto(dados.get("email")).toLowerCase();
            const senha = dados.get("senha") || "";

            if (!nome || !email || !senha) {
                return enviarTexto(
                    res,
                    "Preencha todos os campos.",
                    400
                );
            }

            if (senha.length < 6) {
                return enviarTexto(
                    res,
                    "A senha precisa ter pelo menos 6 caracteres.",
                    400
                );
            }

            const [existentes] = await pool.query(
                `
                SELECT id
                FROM usuario
                WHERE email = ?
                LIMIT 1
                `,
                [email]
            );

            if (existentes.length > 0) {
                return enviarTexto(
                    res,
                    "Este e-mail já está cadastrado.",
                    409
                );
            }

            const senhaHash = await bcrypt.hash(senha, 10);

            await pool.query(
                `
                INSERT INTO usuario
                (nome, email, senha, admin)
                VALUES (?, ?, ?, FALSE)
                `,
                [nome, email, senhaHash]
            );

            return redirecionar(res, "/login");
        }



        if (metodo === "GET" && caminho === "/login") {
            return enviarHTML(res, view.login());
        }

        if (metodo === "POST" && caminho === "/login") {

            const dados = await lerFormulario(req);

            const email = limparTexto(dados.get("email")).toLowerCase();
            const senha = dados.get("senha") || "";

            if (!email || !senha) {
                return enviarTexto(
                    res,
                    "Preencha o e-mail e a senha.",
                    400
                );
            }

            const [usuarios] = await pool.query(
                `
                SELECT
                    id,
                    nome,
                    email,
                    senha,
                    admin
                FROM usuario
                WHERE email = ?
                LIMIT 1
                `,
                [email]
            );

            if (usuarios.length === 0) {
                return enviarTexto(
                    res,
                    "E-mail ou senha incorretos.",
                    401
                );
            }

            const usuario = usuarios[0];

            const senhaCorreta = await bcrypt.compare(
                senha,
                usuario.senha
            );

            if (!senhaCorreta) {
                return enviarTexto(
                    res,
                    "E-mail ou senha incorretos.",
                    401
                );
            }

            criarSessao(res, usuario.id);

            if (Number(usuario.admin) === 1) {
                return redirecionar(res, "/admin");
            }

            return redirecionar(res, "/home");
        }



        if (metodo === "POST" && caminho === "/logout") {

            encerrarSessao(req, res);

            return redirecionar(res, "/");
        }


        if (metodo === "GET" && caminho === "/esqueceu-senha") {
            return enviarHTML(res, view.esqueceuSenha());
        }

        if (metodo === "POST" && caminho === "/esqueceu-senha") {

            const dados = await lerFormulario(req);

            const email = limparTexto(
                dados.get("email")
            ).toLowerCase();

            if (!email) {
                return enviarTexto(
                    res,
                    "Informe seu e-mail.",
                    400
                );
            }

            return enviarHTML(
                res,
                view.messagePage(
                    "Solicitação recebida",
                    "A recuperação de senha precisa de um link de validação enviado ao e-mail cadastrado. Esse envio ainda precisa ser integrado ao projeto.",
                    "/login"
                )
            );
        }

        if (metodo === "GET" && caminho === "/nova-senha") {

            return enviarHTML(
                res,
                view.messagePage(
                    "Recuperação indisponível",
                    "É necessário validar um token enviado por e-mail antes de alterar a senha.",
                    "/login"
                ),
                501
            );
        }

        if (metodo === "GET" && caminho === "/senha-alterada") {
            return enviarHTML(res, view.senhaAlterada());
        }



        const usuario = await obterUsuario(req);


        if (metodo === "GET" && caminho === "/home") {

            if (!exigirLogin(res, usuario)) return;

            return enviarHTML(
                res,
                view.homePage(usuario)
            );
        }



        if (metodo === "GET" && caminho === "/meujardim") {

            if (!exigirLogin(res, usuario)) return;

            return enviarHTML(
                res,
                view.meuJardim()
            );
        }

        

        if (
    metodo === "POST" &&
    caminho === "/meujardim/suasplantas"
) {

    if (!exigirLogin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const acao = dados.get("acao");

        /*
        ======================================
        REGISTRAR CUIDADO DA PLANTA
        ======================================
        */

        if (acao === "cuidar") {

            const plantaId = Number(
                dados.get("planta_id")
            );

            const tipoEvento = limparTexto(
                dados.get("tipoEvento")
            );

            if (
                !Number.isInteger(plantaId) ||
                plantaId <= 0
            ) {
                return enviarTexto(
                    res,
                    "Planta inválida.",
                    400
                );
            }

            if (
                tipoEvento !== "Regar" &&
                tipoEvento !== "Cortar"
            ) {
                return enviarTexto(
                    res,
                    "Evento inválido.",
                    400
                );
            }

            // Confere se a planta pertence ao usuário logado
            const [plantas] = await pool.query(
                `
                SELECT id
                FROM plantas
                WHERE id = ?
                AND usuario_id = ?
                `,
                [
                    plantaId,
                    usuario.id
                ]
            );

            if (plantas.length === 0) {
                return enviarTexto(
                    res,
                    "Planta não encontrada.",
                    404
                );
            }

            await pool.query(
                `
                INSERT INTO eventosPlanta
                (
                    tipoEvento,
                    dataEvento,
                    planta_id
                )
                VALUES (?, CURDATE(), ?)
                `,
                [
                    tipoEvento,
                    plantaId
                ]
            );

            return redirecionar(
                res,
                "/meujardim/suasplantas"
            );
        }

        /*
        ======================================
        CADASTRAR NOVA PLANTA
        ======================================
        */

        const nomePlanta = limparTexto(
            dados.get("nomePlanta")
        );

        const apelidoPlanta = limparTexto(
            dados.get("apelidoPlanta")
        );

        const tipo = limparTexto(
            dados.get("tipo")
        );

        // Recupera as respostas originais
        const campos = [
            "iluminacao",
            "rega",
            "folhas",
            "pragas",
            "solo"
        ];

        const valores = campos.map(
            campo => dados.get(campo)
        );

        // Verifica se todas as perguntas foram respondidas
        if (
            valores.some(
                valor =>
                    valor === null ||
                    String(valor).trim() === ""
            )
        ) {
            return enviarTexto(
                res,
                "Responda todas as perguntas sobre a saúde da planta.",
                400
            );
        }

        const respostas = valores.map(
            valor => Number(valor)
        );

        if (!nomePlanta || !tipo) {

            return enviarTexto(
                res,
                "Informe o nome e o tipo da planta.",
                400
            );
        }

        if (
            nomePlanta.length > 100 ||
            apelidoPlanta.length > 100 ||
            tipo.length > 50
        ) {
            return enviarTexto(
                res,
                "Um dos campos ultrapassou o limite de caracteres.",
                400
            );
        }

        const respostasValidas = respostas.every(
            nota =>
                Number.isInteger(nota) &&
                nota >= 0 &&
                nota <= 20 &&
                nota % 5 === 0
        );

        if (!respostasValidas) {

            return enviarTexto(
                res,
                "Responda corretamente todas as perguntas.",
                400
            );
        }

        // Calcula a saúde da planta
        const saude = respostas.reduce(
            (total, nota) => total + nota,
            0
        );

        /*
        ======================================
        GERAR DESCRIÇÃO DOS CUIDADOS
        ======================================
        */

        const descricaoCuidados =
            gerarCuidadosPlanta(nomePlanta);

        /*
        ======================================
        SALVAR NO BANCO DE DADOS
        ======================================
        */

        const [resultado] = await pool.query(
            `
            INSERT INTO plantas
            (
                nomePlanta,
                apelidoPlanta,
                tipo,
                saude,
                descricaoCuidados,
                usuario_id
            )
            VALUES (?, ?, ?, ?, ?, ?)
            `,
            [
                nomePlanta,
                apelidoPlanta || null,
                tipo,
                saude,
                descricaoCuidados,
                usuario.id
            ]
        );

        console.log("PLANTA CADASTRADA!");
        console.log("ID:", resultado.insertId);
        console.log("NOME:", nomePlanta);
        console.log("SAÚDE:", saude);
        console.log("CUIDADOS:", descricaoCuidados);

        return redirecionar(
            res,
            "/meujardim/suasplantas"
        );

    } catch (erro) {

        console.error(
            "ERRO AO PROCESSAR PLANTA:"
        );

        console.error(erro);

        return enviarTexto(
            res,
            "Não foi possível cadastrar ou registrar o cuidado da planta.",
            500
        );
    }
}




        if (
    metodo === "GET" &&
    caminho === "/meujardim/explorar"
) {

    try {


        if (!exigirLogin(res, usuario)) return;

        const chave = limparTexto(
            url.searchParams.get("chave")
        );

        const valor = limparTexto(
            url.searchParams.get("valor")
        );


        const filtrosPermitidos = [
            "explorePlantaReal",
            "explorePlanta",
            "exploreTipo"
        ];

        let sql = `
            SELECT
                id,
                explorePlantaReal,
                explorePlanta,
                exploreTipo
            FROM explorar
        `;

        const params = [];


        if (chave && valor) {

            if (!filtrosPermitidos.includes(chave)) {
                return enviarTexto(
                    res,
                    "Campo de pesquisa inválido.",
                    400
                );
            }

            sql += ` WHERE ${chave} LIKE ?`;

            params.push(`%${valor}%`);
        }


        sql += " ORDER BY id ASC";


        const [plantas] = await pool.query(
    `
    SELECT
        id,
        explorePlanta,
        explorePlantaReal,
        exploreTipo
    FROM explorar
    WHERE usuario_id = ?
    `,
    [usuario.id]
);

return enviarHTML(
    res,
    view.suasPlantas(plantas, chave, valor)
);

    } catch (erro) {

    console.error("ERRO REAL NA ROTA EXPLORAR:");
    console.error("Código:", erro.code);
    console.error("Mensagem:", erro.message);
    console.error("SQL:", erro.sql);

    return enviarHTML(
        res,
        view.errorPage(
            "Erro ao explorar plantas",
            "Ocorreu um erro ao consultar o banco de dados."
        ),
        500
    );
}
}



        if (metodo === "GET" && caminho === "/feed") {

    if (!exigirLogin(res, usuario)) return;

    const [posts] = await pool.query(
        `
        SELECT
            p.id,
            p.dataPost,
            p.reposts,
            p.curtidas,
            p.comentarios,
            u.nome
        FROM posts p
        INNER JOIN usuario u
            ON u.id = p.usuario_id
        ORDER BY
            p.dataPost DESC,
            p.id DESC
        `
    );

    return enviarHTML(
        res,
        view.feed(posts)
    );
}


        if (metodo === "GET" && caminho === "/perfil") {

            if (!exigirLogin(res, usuario)) return;

            const [[plantas]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM plantas
                WHERE usuario_id = ?
                `,
                [usuario.id]
            );

            const [[posts]] = await pool.query(
                `
                SELECT
                    COUNT(*) AS total,
                    COALESCE(SUM(curtidas), 0) AS totalCurtidas
                FROM posts
                WHERE usuario_id = ?
                `,
                [usuario.id]
            );

            return enviarHTML(
                res,
                view.perfil({
                    nome: usuario.nome,
                    totalPlantas: plantas.total,
                    totalPosts: posts.total,
                    totalCurtidas: posts.totalCurtidas
                })
            );
        }


        if (
            metodo === "GET" &&
            caminho === "/perfil/configuracoes"
        ) {

            if (!exigirLogin(res, usuario)) return;

            return enviarHTML(
                res,
                view.configuracoes(usuario)
            );
        }



        if (
            metodo === "POST" &&
            caminho === "/perfil/configuracoes"
        ) {

            if (!exigirLogin(res, usuario)) return;

            try {

                const dados = await lerFormulario(req);

                const nome = limparTexto(
                    dados.get("nome")
                );

                const email = limparTexto(
                    dados.get("email")
                ).toLowerCase();

                const senha = dados.get("senha") || "";

                if (!nome) {
                    return enviarTexto(
                        res,
                        "O nome é obrigatório.",
                        400
                    );
                }

                if (
                    email &&
                    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
                ) {
                    return enviarTexto(
                        res,
                        "Informe um e-mail válido.",
                        400
                    );
                }

                if (senha && senha.length < 6) {
                    return enviarTexto(
                        res,
                        "A senha deve ter pelo menos 6 caracteres.",
                        400
                    );
                }

                const campos = ["nome = ?"];
                const valores = [nome];

                if (email) {
                    campos.push("email = ?");
                    valores.push(email);
                }

                if (senha) {

                    const senhaHash = await bcrypt.hash(
                        senha,
                        10
                    );

                    campos.push("senha = ?");
                    valores.push(senhaHash);
                }

                valores.push(usuario.id);

                await pool.query(
                    `
                    UPDATE usuario
                    SET ${campos.join(", ")}
                    WHERE id = ?
                    `,
                    valores
                );

                return redirecionar(
                    res,
                    "/perfil"
                );

            } catch (erro) {

                console.error(
                    "Erro ao atualizar configurações:",
                    erro
                );

                if (erro.code === "ER_DUP_ENTRY") {
                    return enviarTexto(
                        res,
                        "Este e-mail já está cadastrado.",
                        409
                    );
                }

                return enviarTexto(
                    res,
                    "Erro ao salvar as configurações.",
                    500
                );
            }
        }



        if (metodo === "GET" && caminho === "/admin") {

            if (!exigirAdmin(res, usuario)) return;

            return enviarHTML(
                res,
                view.admin()
            );
        }



        if (
            metodo === "GET" &&
            caminho === "/admin/dashboard"
        ) {

            if (!exigirAdmin(res, usuario)) return;


            const [[usuarios]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM usuario
                `
            );


            const [[plantas]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM plantas
                `
            );

            const [[estatisticasPosts]] = await pool.query(
                `
                SELECT
                    COUNT(*) AS totalPosts,
                    COALESCE(SUM(curtidas), 0) AS totalCurtidas,
                    COALESCE(SUM(comentarios), 0) AS totalComentarios
                FROM posts
                `
            );

            const termo = limparTexto(
                url.searchParams.get("nome")
            );

            let usuariosEncontrados = [];

            if (termo) {

                const [resultado] = await pool.query(
                    `
                    SELECT
                        id,
                        nome,
                        email,
                        admin
                    FROM usuario
                    WHERE nome LIKE ?
                    ORDER BY nome
                    `,
                    [`%${termo}%`]
                );

                usuariosEncontrados = resultado;
            }

            return enviarHTML(
                res,
                view.dashboard(
                    {
                        usuarios: usuarios.total,
                        plantas: plantas.total,
                        posts: estatisticasPosts.totalPosts,
                        comentarios: estatisticasPosts.totalComentarios,
                        curtidas: estatisticasPosts.totalCurtidas
                    },
                    usuariosEncontrados,
                    termo
                )
            );
        }



        if (
            metodo === "GET" &&
            caminho === "/admin/relatorio"
        ) {

            if (!exigirAdmin(res, usuario)) return;

            const [relatorios] = await pool.query(
                `
                SELECT *
                FROM relatorio
                ORDER BY dataRelatorio DESC
                `
            );

            return enviarHTML(
                res,
                view.relatorio(relatorios)
            );
        }



        return enviarHTML(
            res,
            view.notFound(),
            404
        );

    } catch (erro) {

        console.error(
            "Erro no servidor GardenHub:",
            erro
        );

        if (!res.headersSent) {

            return enviarHTML(
                res,
                view.errorPage(
                    "Erro interno",
                    "Ocorreu um erro ao processar sua solicitação."
                ),
                500
            );
        }

        if (!res.writableEnded) {
            res.end();
        }
    }
}
