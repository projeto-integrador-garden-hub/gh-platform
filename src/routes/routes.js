
import { pool } from "../database/db.js";
import * as view from "../views/views.js";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";


export async function diminuirSaude(plantaId) {
    try {
        const [plantas] = await pool.query(
            `SELECT saude, ultimaAtualizacao
             FROM plantas
             WHERE id = ?`,
            [plantaId]
        );

        if (plantas.length === 0) {
            throw new Error("Planta não encontrada.");
        }

        const planta = plantas[0];

        const agora = new Date();
        const ultimaAtualizacao = new Date(planta.ultimaAtualizacao);

        const intervalo = 24 * 60 * 60 * 1000;

        const periodos = Math.floor(
            (agora - ultimaAtualizacao) / intervalo
        );

        if (periodos <= 0) {
            return Number(planta.saude);
        }

        const perda = periodos * 5;

        const novaSaude = Math.max(
            0,
            Number(planta.saude) - perda
        );

        const novaAtualizacao = new Date(
            ultimaAtualizacao.getTime() + periodos * intervalo
        );

        await pool.query(
            `UPDATE plantas
             SET saude = ?, ultimaAtualizacao = ?
             WHERE id = ?`,
            [novaSaude, novaAtualizacao, plantaId]
        );

        return novaSaude;

    } catch (erro) {
        console.error("Erro ao diminuir saúde:", erro);
        throw erro;
    }
}



export async function regarPlanta(plantaId) {
    try {
        await diminuirSaude(plantaId);

        await pool.query(
            `UPDATE plantas
             SET saude = LEAST(saude + 15, 100),
                 ultimaAtualizacao = NOW()
             WHERE id = ?`,
            [plantaId]
        );

        return true;

    } catch (erro) {
        console.error("Erro ao regar planta:", erro);
        throw erro;
    }
}



export async function podarPlanta(plantaId) {
    try {
        await diminuirSaude(plantaId);

        await pool.query(
            `UPDATE plantas
             SET saude = LEAST(saude + 10, 100),
                 ultimaAtualizacao = NOW()
             WHERE id = ?`,
            [plantaId]
        );

        return true;

    } catch (erro) {
        console.error("Erro ao podar planta:", erro);
        throw erro;
    }
}


const sessoes = new Map();

const COOKIE_NAME = "gardenhub_session";

function lerCookie(req, nome) {
    const cookies = req.headers.cookie || "";

    const cookie = cookies
        .split(";")
        .map(item => item.trim())
        .find(item => item.startsWith(`${nome}=`));

    if (!cookie) return null;

    try {
        return decodeURIComponent(cookie.slice(nome.length + 1));
    } catch {
        return null;
    }
}

function criarSessao(res, usuarioId) {
    const token = randomUUID();

    sessoes.set(token, {
        usuarioId,
        expira: Date.now() + 86400000
    });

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

    if (!token) return null;

    const sessao = sessoes.get(token);

    if (!sessao) return null;

    if (sessao.expira < Date.now()) {
        sessoes.delete(token);
        return null;
    }

    return sessao.usuarioId;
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

function redirecionar(res, destino, status = 303) {
    if (res.writableEnded) return;

    res.writeHead(status, {
        Location: destino
    });

    return res.end();
}


function limparTexto(valor) {
    return String(valor ?? "").trim();
}

function numeroValido(valor) {
    const numero = Number(valor);

    return Number.isInteger(numero) && numero > 0
        ? numero
        : null;
}

async function lerFormulario(req) {
    let corpo = "";

    for await (const parte of req) {
        corpo += parte.toString();

        if (corpo.length > 1000000) {
            throw new Error(
                "O formulário ultrapassou o limite permitido."
            );
        }
    }

    return new URLSearchParams(corpo);
}

async function obterUsuario(req) {
    const usuarioId = obterUsuarioId(req);

    if (!usuarioId) return null;

    const [usuarios] = await pool.query(
        `SELECT id, nome, email, senha, admin
         FROM usuario
         WHERE id = ?
         LIMIT 1`,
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
Iluminação: adapta-se à luz indireta e à meia-sombra.
Rega: regue quando o solo estiver seco.
Solo: utilize substrato bem drenado.
Temperatura: adapta-se a diferentes temperaturas.
`,

        "samambaia": `
Iluminação: prefere luz indireta e ambientes sombreados.
Rega: mantenha o solo levemente úmido, sem encharcar.
Solo: utilize substrato rico em matéria orgânica.
Temperatura: prefere ambientes úmidos e ventilados.
`,

        "manjericao": `
Iluminação: precisa de bastante luz solar.
Rega: mantenha o solo levemente úmido.
Solo: utilize substrato fértil e bem drenado.
Temperatura: prefere ambientes quentes.
`,

        "rosa": `
Iluminação: necessita de boa luminosidade e várias horas de sol.
Rega: mantenha o solo úmido, sem encharcar.
Solo: utilize solo fértil e bem drenado.
Temperatura: desenvolve-se melhor em ambientes ventilados.
`
    };

    return catalogo[nome] || `
Iluminação: verifique a necessidade de luz específica dessa espécie.
Rega: observe a umidade do solo antes de regar.
Solo: utilize substrato adequado à espécie e com boa drenagem.
Temperatura: consulte as condições ideais para essa planta.
`;
}



export async function routes(req, res) {
    try {
        const url = new URL(
            req.url,
            `http://${req.headers.host || "localhost"}`
        );

        const caminho = url.pathname.replace(/\/+$/, "") || "/";
        const metodo = req.method;

        console.log("[GardenHub]", metodo, caminho);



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

            if (nome.length > 100 || email.length > 100) {
                return enviarTexto(
                    res,
                    "Nome ou e-mail ultrapassou o limite permitido.",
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
                "SELECT id FROM usuario WHERE email = ? LIMIT 1",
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
                `INSERT INTO usuario
                 (nome, email, senha, admin)
                 VALUES (?, ?, ?, FALSE)`,
                [nome, email, senhaHash]
            );

            return redirecionar(res, "/login");
        }



        if (metodo === "GET" && caminho === "/login") {
            return enviarHTML(res, view.login());
        }

        if (metodo === "POST" && caminho === "/login") {
            const dados = await lerFormulario(req);

            const email = limparTexto(
                dados.get("email")
            ).toLowerCase();

            const senha = dados.get("senha") || "";

            if (!email || !senha) {
                return enviarTexto(
                    res,
                    "Preencha o e-mail e a senha.",
                    400
                );
            }

            const [usuarios] = await pool.query(
                `SELECT id, nome, email, senha, admin
                 FROM usuario
                 WHERE email = ?
                 LIMIT 1`,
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

            let senhaCorreta = false;

            if (
                typeof usuario.senha === "string" &&
                /^\$2[aby]\$/.test(usuario.senha)
            ) {
                senhaCorreta = await bcrypt.compare(
                    senha,
                    usuario.senha
                );
            } else {
                senhaCorreta = senha === usuario.senha;

                if (senhaCorreta) {
                    const senhaHash = await bcrypt.hash(senha, 10);

                    await pool.query(
                        "UPDATE usuario SET senha = ? WHERE id = ?",
                        [senhaHash, usuario.id]
                    );
                }
            }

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

            if (!usuario) {
                return redirecionar(res, "/login");
            }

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
    metodo === "GET" &&
    caminho === "/meujardim/suasplantas"
) {
    if (!exigirLogin(res, usuario)) return;

    try {

        const chave = limparTexto(
            url.searchParams.get("chave")
        );

        const valor = limparTexto(
            url.searchParams.get("valor")
        );

        const filtrosPermitidos = [
            "nomePlanta",
            "apelidoPlanta",
            "tipo",
            "saude"
        ];


        const [todasPlantas] = await pool.query(
            `SELECT id
             FROM plantas
             WHERE usuario_id = ?`,
            [usuario.id]
        );


        for (const planta of todasPlantas) {
            await diminuirSaude(planta.id);
        }

        let sql = `
            SELECT
                id,
                nomePlanta,
                apelidoPlanta,
                tipo,
                saude,
                descricaoCuidados
            FROM plantas
            WHERE usuario_id = ?
        `;

        const params = [usuario.id];

        if (chave && valor) {

            if (!filtrosPermitidos.includes(chave)) {
                return enviarTexto(
                    res,
                    "Campo de pesquisa inválido.",
                    400
                );
            }

            if (chave === "saude") {

                const saude = Number(valor);

                if (
                    !Number.isInteger(saude) ||
                    saude < 0 ||
                    saude > 100
                ) {
                    return enviarTexto(
                        res,
                        "A saúde deve ser um número entre 0 e 100.",
                        400
                    );
                }

                sql += " AND saude = ?";
                params.push(saude);

            } else {

                sql += ` AND ${chave} LIKE ?`;
                params.push(`%${valor}%`);
            }
        }

        sql += " ORDER BY id DESC";

        const [plantas] = await pool.query(sql, params);

        return enviarHTML(
            res,
            view.suasPlantas(
                plantas,
                chave,
                valor
            )
        );

    } catch (erro) {

        console.error(
            "ERRO AO CARREGAR PLANTAS:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível carregar suas plantas.",
            500
        );
    }
}




if (
    metodo === "POST" &&
    caminho === "/meujardim/suasplantas"
) {
    if (!exigirLogin(res, usuario)) return;

    const dados = await lerFormulario(req);

    const acao = limparTexto(dados.get("acao"));



    if (acao === "cuidar") {

        const plantaId = numeroValido(
            dados.get("planta_id")
        );

        const tipoEvento = limparTexto(
            dados.get("tipoEvento")
        );

        if (!plantaId) {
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

        const [plantas] = await pool.query(
            `SELECT id
             FROM plantas
             WHERE id = ?
             AND usuario_id = ?
             LIMIT 1`,
            [plantaId, usuario.id]
        );

        if (plantas.length === 0) {
            return enviarTexto(
                res,
                "Planta não encontrada.",
                404
            );
        }

 
        await pool.query(
            `INSERT INTO eventosPlanta
             (tipoEvento, dataEvento, planta_id)
             VALUES (?, CURDATE(), ?)`,
            [tipoEvento, plantaId]
        );


        if (tipoEvento === "Regar") {

            await regarPlanta(plantaId);

            console.log(
                `PLANTA REGADA: ${plantaId}`
            );
        }


        if (tipoEvento === "Cortar") {

            await podarPlanta(plantaId);

            console.log(
                `PLANTA PODADA: ${plantaId}`
            );
        }

        console.log(
            `CUIDADO REGISTRADO: ${tipoEvento} - PLANTA: ${plantaId}`
        );

        return redirecionar(
            res,
            "/meujardim/suasplantas"
        );
    }


    const nomePlanta = limparTexto(
        dados.get("nomePlanta")
    );

    const apelidoPlanta = limparTexto(
        dados.get("apelidoPlanta")
    );

    const tipo = limparTexto(
        dados.get("tipo")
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

    const respostas = valores.map(Number);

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

    const saude = respostas.reduce(
        (total, nota) => total + nota,
        0
    );

    const descricaoCuidados =
        gerarCuidadosPlanta(nomePlanta);

    await pool.query(
        `INSERT INTO plantas
         (
            nomePlanta,
            apelidoPlanta,
            tipo,
            saude,
            descricaoCuidados,
            usuario_id
         )
         VALUES (?, ?, ?, ?, ?, ?)`,
        [
            nomePlanta,
            apelidoPlanta || null,
            tipo,
            saude,
            descricaoCuidados,
            usuario.id
        ]
    );

    console.log("PLANTA CADASTRADA:", nomePlanta);
    console.log("SAÚDE:", saude);

    return redirecionar(
        res,
        "/meujardim/suasplantas"
    );
}




        if (
            metodo === "GET" &&
            caminho === "/meujardim/explorar"
        ) {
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

            sql += " ORDER BY explorePlanta ASC";

            const [plantas] = await pool.query(
                sql,
                params
            );

            return enviarHTML(
                res,
                view.explorar(
                    plantas,
                    chave,
                    valor
                )
            );
        }



        if (
            metodo === "GET" &&
            caminho === "/feed"
        ) {
            if (!exigirLogin(res, usuario)) return;
        
            try {
        
                // Buscar publicações
                const [posts] = await pool.query(
                    `SELECT * FROM posts ORDER BY id DESC`
                );
        
                // Buscar plantas do usuário
                const [minhasPlantas] = await pool.query(
                    `SELECT id, nomePlanta
                     FROM plantas
                     WHERE usuario_id = ?`,
                    [usuario.id]
                );
        
                return enviarHTML(
                    res,
                    view.feed(posts, minhasPlantas, usuario.id)
                );
        
            } catch (erro) {
        
                console.error("Erro ao carregar feed:", erro);
        
                return enviarTexto(
                    res,
                    "Não foi possível carregar o Feed.",
                    500
                );
            }
        }


        if (
            metodo === "POST" &&
            caminho === "/feed/publicar"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const descricao = limparTexto(
                dados.get("descricao")
            );

            const plantaInformada = limparTexto(
                dados.get("planta_id")
            );

            const plantaId = plantaInformada
                ? numeroValido(plantaInformada)
                : null;

            if (!descricao) {
                return enviarTexto(
                    res,
                    "Escreva algo antes de publicar.",
                    400
                );
            }

            if (descricao.length > 255) {
                return enviarTexto(
                    res,
                    "A publicação deve ter no máximo 255 caracteres.",
                    400
                );
            }

            if (plantaInformada && !plantaId) {
                return enviarTexto(
                    res,
                    "Planta inválida.",
                    400
                );
            }

            if (plantaId) {
                const [plantas] = await pool.query(
                    `SELECT id
                     FROM plantas
                     WHERE id = ?
                     AND usuario_id = ?
                     LIMIT 1`,
                    [plantaId, usuario.id]
                );

                if (plantas.length === 0) {
                    return enviarTexto(
                        res,
                        "Você só pode associar uma planta sua à publicação.",
                        403
                    );
                }
            }

            await pool.query(
                `INSERT INTO posts
                 (dataPost, descricao, reposts, usuario_id, planta_id)
                 VALUES (CURDATE(), ?, 0, ?, ?)`,
                [
                    descricao,
                    usuario.id,
                    plantaId
                ]
            );

            return redirecionar(res, "/feed");
        }



        if (
            metodo === "POST" &&
            caminho === "/feed/curtir"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const postId = numeroValido(
                dados.get("post_id")
            );

            if (!postId) {
                return enviarTexto(
                    res,
                    "Publicação inválida.",
                    400
                );
            }

            const [posts] = await pool.query(
                "SELECT id FROM posts WHERE id = ? LIMIT 1",
                [postId]
            );

            if (posts.length === 0) {
                return enviarTexto(
                    res,
                    "Publicação não encontrada.",
                    404
                );
            }

            const [curtidas] = await pool.query(
                `SELECT id
                 FROM curtidas
                 WHERE usuario_id = ?
                 AND post_id = ?
                 LIMIT 1`,
                [usuario.id, postId]
            );

            if (curtidas.length > 0) {
                await pool.query(
                    `DELETE FROM curtidas
                     WHERE usuario_id = ?
                     AND post_id = ?`,
                    [usuario.id, postId]
                );
            } else {
                await pool.query(
                    `INSERT INTO curtidas
                     (usuario_id, post_id)
                     VALUES (?, ?)`,
                    [usuario.id, postId]
                );
            }

            return redirecionar(res, "/feed");
        }


        if (
            metodo === "POST" &&
            caminho === "/feed/comentar"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const postId = numeroValido(
                dados.get("post_id")
            );

            const texto = limparTexto(
                dados.get("texto")
            );

            if (!postId || !texto) {
                return enviarTexto(
                    res,
                    "Informe a publicação e o comentário.",
                    400
                );
            }

            if (texto.length > 255) {
                return enviarTexto(
                    res,
                    "O comentário deve ter no máximo 255 caracteres.",
                    400
                );
            }

            const [posts] = await pool.query(
                "SELECT id FROM posts WHERE id = ? LIMIT 1",
                [postId]
            );

            if (posts.length === 0) {
                return enviarTexto(
                    res,
                    "Publicação não encontrada.",
                    404
                );
            }

            await pool.query(
                `INSERT INTO comentarios
                 (texto, dataComentario, usuario_id, post_id)
                 VALUES (?, CURDATE(), ?, ?)`,
                [
                    texto,
                    usuario.id,
                    postId
                ]
            );

            return redirecionar(res, "/feed");
        }



        if (
            metodo === "POST" &&
            caminho === "/feed/comentarios/excluir"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const comentarioId = numeroValido(
                dados.get("comentario_id")
            );

            if (!comentarioId) {
                return enviarTexto(
                    res,
                    "Comentário inválido.",
                    400
                );
            }

            const [resultado] = await pool.query(
                `DELETE FROM comentarios
                 WHERE id = ?
                 AND usuario_id = ?`,
                [
                    comentarioId,
                    usuario.id
                ]
            );

            if (resultado.affectedRows === 0) {
                return enviarTexto(
                    res,
                    "Comentário não encontrado ou sem permissão.",
                    404
                );
            }

            return redirecionar(res, "/feed");
        }


        if (
            metodo === "POST" &&
            caminho === "/feed/excluir"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const postId = numeroValido(
                dados.get("post_id")
            );

            if (!postId) {
                return enviarTexto(
                    res,
                    "Publicação inválida.",
                    400
                );
            }

            const [posts] = await pool.query(
                `SELECT id
                 FROM posts
                 WHERE id = ?
                 AND usuario_id = ?
                 LIMIT 1`,
                [postId, usuario.id]
            );

            if (posts.length === 0) {
                return enviarTexto(
                    res,
                    "Publicação não encontrada ou sem permissão.",
                    404
                );
            }

            await pool.query(
                "DELETE FROM curtidas WHERE post_id = ?",
                [postId]
            );

            await pool.query(
                "DELETE FROM comentarios WHERE post_id = ?",
                [postId]
            );

            await pool.query(
                `DELETE FROM posts
                 WHERE id = ?
                 AND usuario_id = ?`,
                [postId, usuario.id]
            );

            return redirecionar(res, "/feed");
        }


        if (
            metodo === "POST" &&
            caminho === "/feed/repostar"
        ) {
            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const postId = numeroValido(
                dados.get("post_id")
            );

            if (!postId) {
                return enviarTexto(
                    res,
                    "Publicação inválida.",
                    400
                );
            }

            const [posts] = await pool.query(
                "SELECT id FROM posts WHERE id = ? LIMIT 1",
                [postId]
            );

            if (posts.length === 0) {
                return enviarTexto(
                    res,
                    "Publicação não encontrada.",
                    404
                );
            }

            await pool.query(
                "UPDATE posts SET reposts = reposts + 1 WHERE id = ?",
                [postId]
            );

            return redirecionar(res, "/feed");
        }



        if (metodo === "GET" && caminho === "/perfil") {
            if (!exigirLogin(res, usuario)) return;

            const [[plantas]] = await pool.query(
                `SELECT COUNT(*) AS total
                 FROM plantas
                 WHERE usuario_id = ?`,
                [usuario.id]
            );

            const [[posts]] = await pool.query(
                `SELECT COUNT(*) AS total
                 FROM posts
                 WHERE usuario_id = ?`,
                [usuario.id]
            );

            const [[curtidas]] = await pool.query(
                `SELECT COUNT(*) AS total
                 FROM curtidas c
                 INNER JOIN posts p
                    ON p.id = c.post_id
                 WHERE p.usuario_id = ?`,
                [usuario.id]
            );

            return enviarHTML(
                res,
                view.perfil({
                    ...usuario,
                    totalPlantas: plantas.total,
                    totalPosts: posts.total,
                    totalCurtidas: curtidas.total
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

            if (nome.length > 100 || email.length > 100) {
                return enviarTexto(
                    res,
                    "Nome ou e-mail ultrapassou o limite permitido.",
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
                const senhaHash = await bcrypt.hash(senha, 10);

                campos.push("senha = ?");
                valores.push(senhaHash);
            }

            valores.push(usuario.id);

            try {
                await pool.query(
                    `UPDATE usuario
                     SET ${campos.join(", ")}
                     WHERE id = ?`,
                    valores
                );
            } catch (erro) {
                if (erro.code === "ER_DUP_ENTRY") {
                    return enviarTexto(
                        res,
                        "Este e-mail já está cadastrado.",
                        409
                    );
                }

                throw erro;
            }

            return redirecionar(res, "/perfil");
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
                "SELECT COUNT(*) AS total FROM usuario"
            );

            const [[plantas]] = await pool.query(
                "SELECT COUNT(*) AS total FROM plantas"
            );

            const [[posts]] = await pool.query(
                "SELECT COUNT(*) AS total FROM posts"
            );

            const [[comentarios]] = await pool.query(
                "SELECT COUNT(*) AS total FROM comentarios"
            );

            const [[curtidas]] = await pool.query(
                "SELECT COUNT(*) AS total FROM curtidas"
            );

            const termo = limparTexto(
                url.searchParams.get("nome")
            );

            let usuariosEncontrados = [];

            if (termo) {
                const [resultado] = await pool.query(
                    `SELECT id, nome, email, admin
                     FROM usuario
                     WHERE nome LIKE ?
                     ORDER BY nome ASC`,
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
                        posts: posts.total,
                        comentarios: comentarios.total,
                        curtidas: curtidas.total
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
                `SELECT id, dataRelatorio, ocorrencia
                 FROM relatorio
                 ORDER BY dataRelatorio DESC, id DESC`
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
            "ERRO NO SERVIDOR GARDENHUB:"
        );

        console.error(erro);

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
