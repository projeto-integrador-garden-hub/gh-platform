
import { pool } from "../database/db.js";
import * as view from "../views/views.js";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";
import { randomBytes, createHash } from "node:crypto";
import { transporter } from "../database/email.js";

//Verificar esqueceu a senha
//Páginas que falta -> Fedd, Meu Jardim Suas Plantas e Admin

function gerarHashToken(token) {
    return createHash("sha256")
        .update(token)
        .digest("hex");
}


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

        const intervalo = 60 * 60 * 1000;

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

export async function toggleCurtidas(usuario, postId) {

    const conexao = await pool.getConnection();

    try {

        await conexao.beginTransaction();

        // Verificar se o post existe
        const [posts] = await conexao.query(
            `SELECT id
             FROM posts
             WHERE id = ?
             FOR UPDATE`,
            [postId]
        );

        if (posts.length === 0) {
            await conexao.rollback();

            return {
                sucesso: false,
                mensagem: "Publicação não encontrada."
            };
        }

        // Verificar se já existe curtida
        const [curtida] = await conexao.query(
            `SELECT id
             FROM curtidas
             WHERE usuario_id = ?
             AND post_id = ?`,
            [usuario.id, postId]
        );

        let curtiu;

        if (curtida.length > 0) {

            // Remover curtida
            await conexao.query(
                `DELETE FROM curtidas
                 WHERE usuario_id = ?
                 AND post_id = ?`,
                [usuario.id, postId]
            );

            curtiu = false;

        } else {

            // Adicionar curtida
            await conexao.query(
                `INSERT INTO curtidas
                 (usuario_id, post_id)
                 VALUES (?, ?)`,
                [usuario.id, postId]
            );

            curtiu = true;
        }

        // Consultar quantidade atualizada
        const [resultado] = await conexao.query(
            `SELECT COUNT(*) AS total
             FROM curtidas
             WHERE post_id = ?`,
            [postId]
        );

        await conexao.commit();

        return {
            sucesso: true,
            curtiu,
            totalCurtidas: resultado[0].total
        };

    } catch (erro) {

        await conexao.rollback();
        throw erro;

    } finally {

        conexao.release();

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
            const confirmarSenha = dados.get("confirmarSenha") || "";

            if (!nome || !email || !senha || !confirmarSenha) {
                return enviarTexto(
                    res,
                    "Preencha todos os campos.",
                    400
                );
            }
            if (senha !== confirmarSenha) {
                return enviarTexto(
                res,
                "As senhas não correspondem.",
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



        
        // ==========================================
        // ESQUECEU A SENHA - GET
        // ==========================================

        if (
            metodo === "GET" &&
            caminho === "/esqueceu-senha"
        ) {
            return enviarHTML(
                res,
                view.esqueceuSenha()
            );
        }


        // ==========================================
        // ESQUECEU A SENHA - POST
        // ==========================================

        if (
            metodo === "POST" &&
            caminho === "/esqueceu-senha"
        ) {
            try {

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

                const mensagem =
                    "Se o e-mail estiver cadastrado, você receberá um link de recuperação.";

                // Procura o usuário pelo e-mail
                const [usuarios] = await pool.query(
                    `SELECT id, email
                     FROM usuario
                     WHERE email = ?
                     LIMIT 1`,
                    [email]
                );

                // Não revela se o e-mail está cadastrado
                if (usuarios.length === 0) {
                    return enviarTexto(
                        res,
                        mensagem,
                        200
                    );
                }

                const usuario = usuarios[0];

                // Verifica se APP_URL está configurado
                if (!process.env.APP_URL) {
                    throw new Error(
                        "APP_URL não está configurado no arquivo .env."
                    );
                }

                // Gera token aleatório
                const token = randomBytes(32).toString("hex");

                // Gera hash SHA-256 do token
                const tokenHash = gerarHashToken(token);

                // Remove tokens anteriores do usuário
                await pool.query(
                    `DELETE FROM tokens_recuperacao
                     WHERE usuario_id = ?`,
                    [usuario.id]
                );

                // Salva o hash do token no banco
                await pool.query(
                    `INSERT INTO tokens_recuperacao
                     (usuario_id, token_hash, expiracao, utilizado)
                     VALUES (
                         ?,
                         ?,
                         DATE_ADD(NOW(), INTERVAL 15 MINUTE),
                         FALSE
                     )`,
                    [
                        usuario.id,
                        tokenHash
                    ]
                );

                // Monta o link de recuperação
                const endereco = process.env.APP_URL.replace(/\/+$/, "");

                const linkRecuperacao =
                    `${endereco}/alterar-senha?token=${token}`;

                // Envia o e-mail
                try {

                    await transporter.sendMail({

                        from: `"GardenHub" <${process.env.GMAIL_USER}>`,

                        to: usuario.email,

                        subject: "Recuperação de senha - GardenHub",

                        text: `
Olá!

Recebemos uma solicitação para redefinir sua senha no GardenHub.

Acesse o link abaixo para criar uma nova senha:

${linkRecuperacao}

Este link é válido por 15 minutos e poderá ser utilizado apenas uma vez.

Se você não solicitou essa alteração, ignore este e-mail.

GardenHub
                        `,

                        html: `
                            <div style="
                                font-family: Arial, sans-serif;
                                max-width: 600px;
                                margin: auto;
                                padding: 30px;
                                text-align: center;
                                background: #f5f5f5;
                                border-radius: 12px;
                            ">

                                <h2 style="color: #376b45;">
                                    Recuperação de senha
                                </h2>

                                <p>
                                    Recebemos uma solicitação para redefinir
                                    sua senha no GardenHub.
                                </p>

                                <p>
                                    Clique no botão abaixo para criar
                                    uma nova senha:
                                </p>

                                <a
                                    href="${linkRecuperacao}"
                                    style="
                                        display: inline-block;
                                        padding: 14px 25px;
                                        background: #376b45;
                                        color: white;
                                        text-decoration: none;
                                        border-radius: 8px;
                                    "
                                >
                                    Criar nova senha
                                </a>

                                <p style="margin-top: 25px;">
                                    Este link expira em 15 minutos e só
                                    pode ser utilizado uma vez.
                                </p>

                                <p>
                                    Se você não solicitou essa alteração,
                                    ignore este e-mail.
                                </p>

                                <p style="color: #777;">
                                    GardenHub
                                </p>

                            </div>
                        `
                    });

                } catch (erroEmail) {

                    console.error(
                        "Erro ao enviar e-mail:",
                        erroEmail
                    );

                    // Remove o token se o envio falhar
                    await pool.query(
                        `DELETE FROM tokens_recuperacao
                         WHERE token_hash = ?`,
                        [tokenHash]
                    );

                    return enviarTexto(
                        res,
                        "Não foi possível enviar o e-mail. Tente novamente mais tarde.",
                        500
                    );
                }

                return enviarTexto(
                    res,
                    mensagem,
                    200
                );

            } catch (erro) {

                console.error(
                    "Erro na recuperação de senha:",
                    erro
                );

                return enviarTexto(
                    res,
                    "Erro ao solicitar recuperação de senha.",
                    500
                );
            }
        }


        // ==========================================
        // ALTERAR SENHA - GET
        // ==========================================

        if (
            metodo === "GET" &&
            caminho === "/alterar-senha"
        ) {
            try {

                const token = url.searchParams.get("token");

                if (
                    !token ||
                    !/^[a-f0-9]{64}$/i.test(token)
                ) {
                    return enviarTexto(
                        res,
                        "Link de recuperação inválido.",
                        400
                    );
                }

                const tokenHash = gerarHashToken(token);

                // Verifica se o token existe e está válido
                const [tokens] = await pool.query(
                    `SELECT id
                     FROM tokens_recuperacao
                     WHERE token_hash = ?
                     AND expiracao > NOW()
                     AND utilizado = FALSE
                     LIMIT 1`,
                    [tokenHash]
                );

                if (tokens.length === 0) {
                    return enviarTexto(
                        res,
                        "Este link de recuperação é inválido, expirou ou já foi utilizado.",
                        400
                    );
                }

                // Exibe a tela de alteração de senha
                return enviarHTML(
                    res,
                    view.novaSenha(token)
                );

            } catch (erro) {

                console.error(
                    "Erro ao validar token:",
                    erro
                );

                return enviarTexto(
                    res,
                    "Erro ao verificar o link de recuperação.",
                    500
                );
            }
        }


        // ==========================================
        // ALTERAR SENHA - POST
        // ==========================================

        if (
            metodo === "POST" &&
            caminho === "/alterar-senha"
        ) {
            let conexao;

            try {

                const dados = await lerFormulario(req);

                const token = String(
                    dados.get("token") || ""
                );

                const novaSenha = String(
                    dados.get("nova_senha") || ""
                );

                const confirmarSenha = String(
                    dados.get("confirmar_senha") || ""
                );

                // Verifica campos
                if (
                    !token ||
                    !novaSenha ||
                    !confirmarSenha
                ) {
                    return enviarTexto(
                        res,
                        "Preencha todos os campos.",
                        400
                    );
                }

                // Verifica formato do token
                if (!/^[a-f0-9]{64}$/i.test(token)) {
                    return enviarTexto(
                        res,
                        "Token inválido.",
                        400
                    );
                }

                // Verifica tamanho da senha
                if (novaSenha.length < 8) {
                    return enviarTexto(
                        res,
                        "A senha deve possuir pelo menos 8 caracteres.",
                        400
                    );
                }

                // Confirma se as senhas são iguais
                if (novaSenha !== confirmarSenha) {
                    return enviarTexto(
                        res,
                        "As senhas não coincidem.",
                        400
                    );
                }

                const tokenHash = gerarHashToken(token);

                // Inicia transação
                conexao = await pool.getConnection();

                await conexao.beginTransaction();

                // Busca e bloqueia o token
                const [tokens] = await conexao.query(
                    `SELECT id, usuario_id
                     FROM tokens_recuperacao
                     WHERE token_hash = ?
                     AND expiracao > NOW()
                     AND utilizado = FALSE
                     LIMIT 1
                     FOR UPDATE`,
                    [tokenHash]
                );

                if (tokens.length === 0) {

                    await conexao.rollback();

                    return enviarTexto(
                        res,
                        "Este link de recuperação é inválido, expirou ou já foi utilizado.",
                        400
                    );
                }

                const tokenBanco = tokens[0];

                // Criptografa a nova senha
                const senhaHash = await bcrypt.hash(
                    novaSenha,
                    10
                );

                // Atualiza a senha do usuário
                await conexao.query(
                    `UPDATE usuario
                     SET senha = ?
                     WHERE id = ?`,
                    [
                        senhaHash,
                        tokenBanco.usuario_id
                    ]
                );

                // Marca o token como utilizado
                await conexao.query(
                    `UPDATE tokens_recuperacao
                     SET utilizado = TRUE
                     WHERE id = ?`,
                    [tokenBanco.id]
                );

                // Finaliza transação
                await conexao.commit();

                // Redireciona para a tela de sucesso
                return redirecionar(
                    res,
                    "/senha-alterada"
                );

            } catch (erro) {

                if (conexao) {
                    await conexao.rollback();
                }

                console.error(
                    "Erro ao alterar senha:",
                    erro
                );

                return enviarTexto(
                    res,
                    "Erro ao atualizar senha.",
                    500
                );

            } finally {

                if (conexao) {
                    conexao.release();
                }
            }
        }


        // ==========================================
        // SENHA ALTERADA - GET
        // ==========================================

        if (
            metodo === "GET" &&
            caminho === "/senha-alterada"
        ) {
            return enviarHTML(
                res,
                view.senhaAlterada()
            );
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

    try {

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
            SELECT id, explorePlantaReal, explorePlanta, exploreTipo, ambientes, iluminacoes, manutencao, preferencia, imagem FROM explorar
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

        let recomendadas = [];

        const mostrarRecomendacoes =
            url.searchParams.get("recomendacoes") === "1";

        if (mostrarRecomendacoes) {

            const [pesquisas] = await pool.query(
                `SELECT
                    resposta1,
                    resposta2,
                    resposta3,
                    resposta4
                 FROM pesquisa
                 WHERE usuario_id = ?
                 ORDER BY id DESC
                 LIMIT 1`,
                [usuario.id]
            );

            if (pesquisas.length > 0) {

                const pesquisa = pesquisas[0];

                let manutencao;

                if (pesquisa.resposta3 === "Pouco tempo") {

                    manutencao = "Baixa";

                } else if (
                    pesquisa.resposta3 === "Alguns dias na semana"
                ) {

                    manutencao = "Média";

                } else {

                    manutencao = "Alta";
                }


                const [todasPlantas] = await pool.query(
                    `SELECT
                        id,
                        explorePlanta,
                        explorePlantaReal,
                        exploreTipo,
                        ambientes,
                        iluminacoes,
                        manutencao,
                        preferencia,
                        imagem
                     FROM explorar`
                );


                recomendadas = todasPlantas.map(planta => {

                    let pontuacao = 0;


                    const ambientes = (planta.ambientes || "")
                        .split(",")
                        .map(item => item.trim());

                    if (
                        ambientes.includes(pesquisa.resposta1)
                    ) {
                        pontuacao += 1;
                    }

                    const iluminacoes = (planta.iluminacoes || "")
                        .split(",")
                        .map(item => item.trim());

                    if (
                        iluminacoes.includes(pesquisa.resposta2)
                    ) {
                        pontuacao += 1;
                    }


                    if (
                        planta.manutencao === manutencao
                    ) {
                        pontuacao += 1;
                    }


                    if (
                        planta.preferencia === pesquisa.resposta4
                    ) {
                        pontuacao += 2;
                    }

                    return {
                        ...planta,
                        pontuacao
                    };

                })


                .filter(planta => planta.pontuacao > 0)

                .sort((a, b) => b.pontuacao - a.pontuacao)

                .slice(0, 10);

                console.log(
                    "RESPOSTAS DO USUÁRIO:",
                    pesquisa
                );

                console.log(
                    "PLANTAS RECOMENDADAS:",
                    recomendadas
                );
            }
        }

        return enviarHTML(
            res,
            view.explorar(
                plantas,
                chave,
                valor,
                recomendadas
            )
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar Explore:",
            erro
        );

        return enviarTexto(
            res,
            "Erro ao carregar a página Explore.",
            500
        );
    }
}
        if (
    metodo === "POST" &&
    caminho === "/meujardim/pesquisa"
) {
    if (!exigirLogin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const resposta1 = limparTexto(dados.get("resposta1"));
        const resposta2 = limparTexto(dados.get("resposta2"));
        const resposta3 = limparTexto(dados.get("resposta3"));
        const resposta4 = limparTexto(dados.get("resposta4"));

        const opcoes = {
            resposta1: [
                "Dentro de casa",
                "No quintal ou jardim",
                "Na varanda"
            ],

            resposta2: [
                "Recebe sol direto",
                "Recebe luz indireta",
                "Tem pouca luz natural"
            ],

            resposta3: [
                "Pouco tempo",
                "Alguns dias na semana",
                "Posso cuidar frequentemente"
            ],

            resposta4: [
                "Plantas com flores",
                "Plantas com folhagens",
                "Plantas para temperos ou chás"
            ]
        };

        if (
            !opcoes.resposta1.includes(resposta1) ||
            !opcoes.resposta2.includes(resposta2) ||
            !opcoes.resposta3.includes(resposta3) ||
            !opcoes.resposta4.includes(resposta4)
        ) {
            return enviarTexto(
                res,
                "Preencha todas as perguntas corretamente.",
                400
            );
        }

        await pool.query(
            `INSERT INTO pesquisa (
                resposta1,
                resposta2,
                resposta3,
                resposta4,
                usuario_id
            ) VALUES (?, ?, ?, ?, ?)`,
            [
                resposta1,
                resposta2,
                resposta3,
                resposta4,
                usuario.id
            ]
        );

        res.writeHead(302, {
            Location: "/meujardim/explorar?recomendacoes=1"
        });

        return res.end();

    } catch (erro) {

        console.error(
            "Erro ao salvar pesquisa:",
            erro
        );

        return enviarTexto(
            res,
            "Erro ao salvar respostas.",
            500
        );
    }
}





if (
    metodo === "GET" &&
    caminho === "/feed"
) {
    if (!exigirLogin(res, usuario)) return;

    try {

        
const [posts] = await pool.query(
    `SELECT
        p.*,
        u.nome AS autor,
        'publicacao' AS tipo,
        p.dataPost AS dataExibicao,

        (
            SELECT COUNT(*)
            FROM curtidas c
            WHERE c.post_id = p.id
        ) AS totalCurtidas

    FROM posts p

    INNER JOIN usuario u
        ON u.id = p.usuario_id

    UNION ALL

    SELECT
        p.*,
        u.nome AS autor,
        'repost' AS tipo,
        r.dataRepost AS dataExibicao,

        (
            SELECT COUNT(*)
            FROM curtidas c
            WHERE c.post_id = p.id
        ) AS totalCurtidas

    FROM reposts r

    INNER JOIN posts p
        ON p.id = r.post_id

    INNER JOIN usuario u
        ON u.id = p.usuario_id

    WHERE r.usuario_id = ?

    ORDER BY dataExibicao DESC`,

    [usuario.id]
);


        // Buscar plantas do usuário
        const [minhasPlantas] = await pool.query(
            `SELECT id, nomePlanta
             FROM plantas
             WHERE usuario_id = ?`,
            [usuario.id]
        );

        // Buscar comentários das publicações
        const [comentarios] = await pool.query(
            `SELECT
                c.id,
                c.texto,
                c.dataComentario,
                c.usuario_id,
                c.post_id,
                u.nome

            FROM comentarios c

            INNER JOIN usuario u
                ON u.id = c.usuario_id

            ORDER BY c.id ASC`
        );

        // Associar comentários a cada publicação
        for (const post of posts) {

            post.comentariosLista = comentarios.filter(
                comentario =>
                    Number(comentario.post_id) === Number(post.id)
            );

        }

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

    try {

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

        // Verificar se a planta pertence ao usuário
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

        // Salvar publicação no banco de dados
        await pool.query(
            `INSERT INTO posts
            (dataPost, descricao, usuario_id, planta_id)
            VALUES (CURDATE(), ?, ?, ?)`,
            [
                descricao,
                usuario.id,
                plantaId
            ]
        );

        return redirecionar(res, "/feed");

    } catch (erro) {

        console.error("Erro ao publicar:", erro);

        return enviarTexto(
            res,
            "Não foi possível publicar.",
            500
        );
    }
}



if (
    metodo === "POST" &&
    caminho === "/feed/curtir"
) {

    if (!exigirLogin(res, usuario)) return;

    try {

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

        const resultado = await toggleCurtidas(
            usuario,
            postId
        );

        if (!resultado.sucesso) {
            return enviarTexto(
                res,
                resultado.mensagem,
                404
            );
        }

        return redirecionar(res, "/feed");

    } catch (erro) {

        console.error("Erro ao curtir:", erro);

        return enviarTexto(
            res,
            "Não foi possível processar a curtida.",
            500
        );
    }
}



if (
    metodo === "POST" &&
    caminho === "/feed/comentar"
) {
    if (!exigirLogin(res, usuario)) return;

    try {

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
    (texto, usuario_id, post_id, dataComentario)
    VALUES (?, ?, ?, NOW())`,
    [texto, usuario.id, postId]
);

        return redirecionar(res, "/feed");

    } catch (erro) {

        console.error("Erro ao comentar:", erro);

        return enviarTexto(
            res,
            "Não foi possível publicar o comentário.",
            500
        );
    }
}




if (
    metodo === "POST" &&
    caminho === "/feed/comentarios/excluir"
) {
    if (!exigirLogin(res, usuario)) return;

    try {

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

    } catch (erro) {

        console.error("Erro ao excluir comentário:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir o comentário.",
            500
        );
    }
}



if (
    metodo === "POST" &&
    caminho === "/feed/excluir"
) {
    if (!exigirLogin(res, usuario)) return;

    let conexao;

    try {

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

        conexao = await pool.getConnection();

        await conexao.beginTransaction();

        const [posts] = await conexao.query(
            `SELECT id
             FROM posts
             WHERE id = ?
             AND usuario_id = ?
             FOR UPDATE`,
            [postId, usuario.id]
        );

        if (posts.length === 0) {

            await conexao.rollback();

            return enviarTexto(
                res,
                "Publicação não encontrada ou sem permissão.",
                404
            );
        }

        // Excluir curtidas
        await conexao.query(
            "DELETE FROM curtidas WHERE post_id = ?",
            [postId]
        );

        // Excluir comentários
        await conexao.query(
            "DELETE FROM comentarios WHERE post_id = ?",
            [postId]
        );

        // Excluir repostagens da publicação
        await conexao.query(
            "DELETE FROM reposts WHERE post_id = ?",
            [postId]
        );

        // Excluir publicação
        await conexao.query(
            `DELETE FROM posts
             WHERE id = ?
             AND usuario_id = ?`,
            [postId, usuario.id]
        );

        await conexao.commit();

        return redirecionar(res, "/feed");

    } catch (erro) {

        if (conexao) {
            await conexao.rollback();
        }

        console.error("Erro ao excluir publicação:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir a publicação.",
            500
        );

    } finally {

        if (conexao) {
            conexao.release();
        }
    }
}








if (metodo === "GET" && caminho === "/perfil") {

    if (!exigirLogin(res, usuario)) return;

    // =====================================
    // 1. DADOS DO USUÁRIO
    // =====================================

    const [[dadosUsuario]] = await pool.query(
        `SELECT
            id,
            nome,
            email,
            sobreMim
         FROM usuario
         WHERE id = ?`,
        [usuario.id]
    );

    // =====================================
    // 2. QUANTIDADE DE PLANTAS
    // =====================================

    const [[plantas]] = await pool.query(
        `SELECT COUNT(*) AS total
         FROM plantas
         WHERE usuario_id = ?`,
        [usuario.id]
    );

    // =====================================
    // 3. QUANTIDADE DE POSTS
    // =====================================

    const [[posts]] = await pool.query(
        `SELECT COUNT(*) AS total
         FROM posts
         WHERE usuario_id = ?`,
        [usuario.id]
    );

    // =====================================
    // 4. QUANTIDADE DE CURTIDAS
    // =====================================

    const [[curtidas]] = await pool.query(
        `SELECT COUNT(*) AS total
         FROM curtidas c
         INNER JOIN posts p
            ON p.id = c.post_id
         WHERE p.usuario_id = ?`,
        [usuario.id]
    );

    // =====================================
    // 5. PLANTAS DO USUÁRIO
    // =====================================

    const [minhasPlantas] = await pool.query(
        `SELECT
            id,
            nomePlanta,
            apelidoPlanta,
            tipo,
            saude
         FROM plantas
         WHERE usuario_id = ?
         ORDER BY id DESC`,
        [usuario.id]
    );

    // =====================================
    // 6. PUBLICAÇÕES DO USUÁRIO
    // =====================================

    const [minhasPublicacoes] = await pool.query(
        `SELECT
            p.id,
            p.descricao,
            p.dataPost,
            p.planta_id,
            pl.nomePlanta
         FROM posts p
         LEFT JOIN plantas pl
            ON pl.id = p.planta_id
         WHERE p.usuario_id = ?
         ORDER BY p.id DESC`,
        [usuario.id]
    );

    // =====================================
    // 7. ENVIAR DADOS PARA O VIEWS.JS
    // =====================================

    if (!dadosUsuario) {
        return enviarTexto(
            res,
            "Usuário não encontrado.",
            404
        );
    }

    return enviarHTML(
        res,
        view.perfil({

            ...dadosUsuario,

            totalPlantas: plantas.total,

            totalPosts: posts.total,

            totalCurtidas: curtidas.total,

            minhasPlantas: minhasPlantas,

            minhasPublicacoes: minhasPublicacoes

        })
    );

}


        

if (metodo === "POST" && caminho === "/perfil/editar") {

    if (!exigirLogin(res, usuario)) return;

    const dados = await lerFormulario(req);

    // =====================================
    // 1. RECEBER OS DADOS
    // =====================================

    const nome = limparTexto(
        dados.get("nome")
    );

    const email = limparTexto(
        dados.get("email")
    ).toLowerCase();

    const sobreMim = limparTexto(
        dados.get("sobreMim") || ""
    );

    const senha = dados.get("senha") || "";

    // =====================================
    // 2. VALIDAR NOME
    // =====================================

    if (!nome) {

        return enviarTexto(
            res,
            "O nome é obrigatório.",
            400
        );

    }

    // =====================================
    // 3. VALIDAR EMAIL
    // =====================================

    if (
        !email ||
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {

        return enviarTexto(
            res,
            "Informe um e-mail válido.",
            400
        );

    }

    // =====================================
    // 4. VALIDAR TAMANHO DOS CAMPOS
    // =====================================

    if (
        nome.length > 100 ||
        email.length > 100 ||
        sobreMim.length > 1000
    ) {

        return enviarTexto(
            res,
            "Um dos campos ultrapassou o limite permitido.",
            400
        );

    }

    // =====================================
    // 5. VALIDAR SENHA
    // =====================================

    if (senha && senha.length < 6) {

        return enviarTexto(
            res,
            "A senha deve ter pelo menos 6 caracteres.",
            400
        );

    }

    // =====================================
    // 6. PREPARAR ATUALIZAÇÃO
    // =====================================

    const campos = [
        "nome = ?",
        "email = ?",
        "sobreMim = ?"
    ];

    const valores = [
        nome,
        email,
        sobreMim
    ];

    // =====================================
    // 7. ATUALIZAR SENHA SE PREENCHIDA
    // =====================================

    if (senha) {

        const senhaHash = await bcrypt.hash(senha, 10);

        campos.push("senha = ?");

        valores.push(senhaHash);

    }

    valores.push(usuario.id);

    // =====================================
    // 8. ATUALIZAR NO MYSQL
    // =====================================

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

    // =====================================
    // 9. VOLTAR PARA O PERFIL
    // =====================================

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

    try {

        // Buscar total de usuários
        const [[usuarios]] = await pool.query(
            `SELECT COUNT(*) AS total FROM usuario`
        );

        // Buscar total de plantas
        const [[plantas]] = await pool.query(
            `SELECT COUNT(*) AS total FROM plantas`
        );

        // Buscar total de publicações
        const [[posts]] = await pool.query(
            `SELECT COUNT(*) AS total FROM posts`
        );

        // Buscar total de comentários
        const [[comentarios]] = await pool.query(
            `SELECT COUNT(*) AS total FROM comentarios`
        );

        // Buscar total de curtidas
        const [[curtidas]] = await pool.query(
            `SELECT COUNT(*) AS total FROM curtidas`
        );

        // Capturar termo de pesquisa
        const termo = limparTexto(
            url.searchParams.get("nome")
        );

        let usuariosEncontrados = [];

        // Pesquisar usuários pelo nome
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

        // Enviar dados para o dashboard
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

    } catch (erro) {

        console.error(
            "Erro ao carregar dashboard:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível carregar o dashboard.",
            500
        );
    }
}


        if (
    metodo === "GET" &&
    caminho === "/admin/configuracoes"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {


        const [usuarios] = await pool.query(
            `SELECT id, nome, email, admin
             FROM usuario
             ORDER BY id DESC`
        );


        const [posts] = await pool.query(
            `SELECT
                p.id,
                p.descricao,
                p.dataPost,
                u.nome AS autor
             FROM posts p
             INNER JOIN usuario u
                ON u.id = p.usuario_id
             ORDER BY p.id DESC`
        );


        const [comentarios] = await pool.query(
            `SELECT
                c.id,
                c.texto,
                c.dataComentario,
                u.nome AS autor
             FROM comentarios c
             INNER JOIN usuario u
                ON u.id = c.usuario_id
             ORDER BY c.id DESC`
        );


        const [plantas] = await pool.query(
            `SELECT
                id,
                nomePlanta,
                apelidoPlanta,
                tipo,
                saude,
                usuario_id
             FROM plantas
             ORDER BY id DESC`
        );


        return enviarHTML(
            res,
            view.adminConfiguracoes({
                usuarios,
                posts,
                comentarios,
                plantas
            })
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar configurações administrativas:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível carregar o painel de controle.",
            500
        );
    }
}






if (
    metodo === "POST" &&
    caminho === "/admin/posts/excluir"
) {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;
    let transacaoIniciada = false;

    try {

        const dados = await lerFormulario(req);
        const id = numeroValido(dados.get("id"));

        if (!id) {
            return enviarTexto(
                res,
                "Publicação inválida.",
                400
            );
        }

        conexao = await pool.getConnection();

        await conexao.beginTransaction();
        transacaoIniciada = true;

        // Verificar se a publicação existe
        const [posts] = await conexao.query(
            `SELECT id FROM posts WHERE id = ?`,
            [id]
        );

        if (posts.length === 0) {

            await conexao.rollback();
            transacaoIniciada = false;

            return enviarTexto(
                res,
                "Publicação não encontrada.",
                404
            );
        }

        // Excluir comentários
        await conexao.query(
            `DELETE FROM comentarios
             WHERE post_id = ?`,
            [id]
        );

        // Excluir curtidas
        await conexao.query(
            `DELETE FROM curtidas
             WHERE post_id = ?`,
            [id]
        );

        // Excluir reposts
        await conexao.query(
            `DELETE FROM reposts
             WHERE post_id = ?`,
            [id]
        );

        // Excluir publicação
        await conexao.query(
            `DELETE FROM posts
             WHERE id = ?`,
            [id]
        );

        await conexao.commit();
        transacaoIniciada = false;

        return redirecionar(
            res,
            "/admin/configuracoes"
        );

    } catch (erro) {

        if (conexao && transacaoIniciada) {
            await conexao.rollback();
        }

        console.error(
            "Erro ao excluir publicação:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível excluir a publicação.",
            500
        );

    } finally {

        if (conexao) {
            conexao.release();
        }

    }
}




if (
    metodo === "POST" &&
    caminho === "/admin/comentarios/excluir"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const id = numeroValido(dados.get("id"));

        if (!id) {
            return enviarTexto(res, "Comentário inválido.", 400);
        }

        const [resultado] = await pool.query(
            `DELETE FROM comentarios WHERE id = ?`,
            [id]
        );

        if (resultado.affectedRows === 0) {
            return enviarTexto(
                res,
                "Comentário não encontrado.",
                404
            );
        }

        return redirecionar(res, "/admin/configuracoes");

    } catch (erro) {

        console.error("Erro ao excluir comentário:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir o comentário.",
            500
        );
    }
}




if (
    metodo === "POST" &&
    caminho === "/admin/plantas/excluir"
) {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;
    let transacaoIniciada = false;

    try {

        const dados = await lerFormulario(req);
        const id = numeroValido(dados.get("id"));

        if (!id) {
            return enviarTexto(
                res,
                "Planta inválida.",
                400
            );
        }

        conexao = await pool.getConnection();

        await conexao.beginTransaction();
        transacaoIniciada = true;

        // Verificar se a planta existe
        const [plantas] = await conexao.query(
            `SELECT id FROM plantas WHERE id = ?`,
            [id]
        );

        if (plantas.length === 0) {

            await conexao.rollback();
            transacaoIniciada = false;

            return enviarTexto(
                res,
                "Planta não encontrada.",
                404
            );
        }

        // 1. Excluir comentários dos posts da planta
        await conexao.query(
            `DELETE FROM comentarios
             WHERE post_id IN (
                 SELECT id FROM posts
                 WHERE planta_id = ?
             )`,
            [id]
        );

        // 2. Excluir curtidas dos posts da planta
        await conexao.query(
            `DELETE FROM curtidas
             WHERE post_id IN (
                 SELECT id FROM posts
                 WHERE planta_id = ?
             )`,
            [id]
        );

        // 3. Excluir reposts dos posts da planta
        await conexao.query(
            `DELETE FROM reposts
             WHERE post_id IN (
                 SELECT id FROM posts
                 WHERE planta_id = ?
             )`,
            [id]
        );

        // 4. Excluir posts associados à planta
        await conexao.query(
            `DELETE FROM posts
             WHERE planta_id = ?`,
            [id]
        );

        // 5. Excluir eventos da planta
        await conexao.query(
            `DELETE FROM eventosPlanta
             WHERE planta_id = ?`,
            [id]
        );

        // 6. Excluir planta
        await conexao.query(
            `DELETE FROM plantas
             WHERE id = ?`,
            [id]
        );

        await conexao.commit();
        transacaoIniciada = false;

        return redirecionar(
            res,
            "/admin/configuracoes"
        );

    } catch (erro) {

        if (conexao && transacaoIniciada) {
            await conexao.rollback();
        }

        console.error(
            "Erro ao excluir planta:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível excluir a planta.",
            500
        );

    } finally {

        if (conexao) {
            conexao.release();
        }

    }
}


if (
    metodo === "POST" &&
    caminho === "/admin/usuarios/excluir"
) {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;
    let transacaoIniciada = false;

    try {

        const dados = await lerFormulario(req);
        const id = numeroValido(dados.get("id"));

        if (!id) {
            return enviarTexto(res, "Usuário inválido.", 400);
        }

        // Impedir a exclusão da própria conta
        if (Number(id) === Number(usuario.id)) {
            return enviarTexto(
                res,
                "Você não pode excluir sua própria conta.",
                403
            );
        }

        conexao = await pool.getConnection();

        await conexao.beginTransaction();
        transacaoIniciada = true;

        // Verificar se o usuário existe
        const [usuarios] = await conexao.query(
            `SELECT id FROM usuario WHERE id = ?`,
            [id]
        );

        if (usuarios.length === 0) {

            await conexao.rollback();
            transacaoIniciada = false;

            return enviarTexto(
                res,
                "Usuário não encontrado.",
                404
            );
        }

        // 1. Excluir comentários feitos pelo usuário
        // e comentários dos posts que serão excluídos
        await conexao.query(
            `DELETE FROM comentarios
             WHERE usuario_id = ?
             OR post_id IN (
                 SELECT id FROM posts
                 WHERE usuario_id = ?
                 OR planta_id IN (
                     SELECT id FROM plantas
                     WHERE usuario_id = ?
                 )
             )`,
            [id, id, id]
        );

        // 2. Excluir curtidas feitas pelo usuário
        // e curtidas dos posts que serão excluídos
        await conexao.query(
            `DELETE FROM curtidas
             WHERE usuario_id = ?
             OR post_id IN (
                 SELECT id FROM posts
                 WHERE usuario_id = ?
                 OR planta_id IN (
                     SELECT id FROM plantas
                     WHERE usuario_id = ?
                 )
             )`,
            [id, id, id]
        );

        // 3. Excluir reposts feitos pelo usuário
        // e reposts dos posts que serão excluídos
        await conexao.query(
            `DELETE FROM reposts
             WHERE usuario_id = ?
             OR post_id IN (
                 SELECT id FROM posts
                 WHERE usuario_id = ?
                 OR planta_id IN (
                     SELECT id FROM plantas
                     WHERE usuario_id = ?
                 )
             )`,
            [id, id, id]
        );

        // 4. Excluir posts do usuário
        // e posts associados às plantas dele
        await conexao.query(
            `DELETE FROM posts
             WHERE usuario_id = ?
             OR planta_id IN (
                 SELECT id FROM plantas
                 WHERE usuario_id = ?
             )`,
            [id, id]
        );

        // 5. Excluir eventos das plantas do usuário
        await conexao.query(
            `DELETE FROM eventosPlanta
             WHERE planta_id IN (
                 SELECT id FROM plantas
                 WHERE usuario_id = ?
             )`,
            [id]
        );

        // 6. Excluir pesquisas do usuário
        await conexao.query(
            `DELETE FROM pesquisa
             WHERE usuario_id = ?`,
            [id]
        );

        // 7. Excluir plantas do usuário
        await conexao.query(
            `DELETE FROM plantas
             WHERE usuario_id = ?`,
            [id]
        );

        // 8. Garantir que não existam curtidas do usuário
await conexao.query(
    `DELETE FROM curtidas
     WHERE usuario_id = ?`,
    [id]
);

// Conferir se ainda existem curtidas
const [curtidasRestantes] = await conexao.query(
    `SELECT COUNT(*) AS total
     FROM curtidas
     WHERE usuario_id = ?`,
    [id]
);

console.log(
    "ID DO USUÁRIO:", id
);

console.log(
    "CURTIDAS RESTANTES:",
    curtidasRestantes[0].total
);

// Impedir exclusão caso ainda existam curtidas
if (Number(curtidasRestantes[0].total) > 0) {

    throw new Error(
        "Ainda existem curtidas vinculadas ao usuário."
    );

}

// Finalmente excluir o usuário
await conexao.query(
    `DELETE FROM usuario
     WHERE id = ?`,
    [id]
);

        await conexao.commit();
        transacaoIniciada = false;

        return redirecionar(
            res,
            "/admin/configuracoes"
        );

    } catch (erro) {

        if (conexao && transacaoIniciada) {
            await conexao.rollback();
        }

        console.error(
            "Erro ao excluir usuário:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível excluir o usuário. Verifique o terminal para identificar o erro.",
            500
        );

    } finally {

        if (conexao) {
            conexao.release();
        }

    }
}



if (
    metodo === "POST" &&
    caminho === "/admin/posts/editar"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const id = numeroValido(dados.get("id"));
        const descricao = dados.get("descricao")?.trim();

        if (!id || !descricao) {
            return enviarTexto(res, "Dados da publicação inválidos.", 400);
        }

        await pool.query(
            `UPDATE posts
             SET descricao = ?
             WHERE id = ?`,
            [descricao, id]
        );

        return redirecionar(res, "/admin/configuracoes");

    } catch (erro) {

        console.error("Erro ao editar publicação:", erro);

        return enviarTexto(res, "Não foi possível editar a publicação.", 500);
    }
}




if (
    metodo === "POST" &&
    caminho === "/admin/comentarios/editar"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const id = numeroValido(dados.get("id"));
        const texto = dados.get("texto")?.trim();

        if (!id || !texto) {
            return enviarTexto(res, "Dados do comentário inválidos.", 400);
        }

        await pool.query(
            `UPDATE comentarios
             SET texto = ?
             WHERE id = ?`,
            [texto, id]
        );

        return redirecionar(res, "/admin/configuracoes");

    } catch (erro) {

        console.error("Erro ao editar comentário:", erro);

        return enviarTexto(res, "Não foi possível editar o comentário.", 500);
    }
}




if (
    metodo === "POST" &&
    caminho === "/admin/plantas/editar"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {

        const dados = await lerFormulario(req);

        const id = numeroValido(dados.get("id"));
        const nomePlanta = dados.get("nomePlanta")?.trim();
        const apelidoPlanta = dados.get("apelidoPlanta")?.trim() || null;
        const tipo = dados.get("tipo")?.trim();

        if (!id || !nomePlanta || !tipo) {
            return enviarTexto(res, "Dados da planta inválidos.", 400);
        }

        await pool.query(
            `UPDATE plantas
             SET nomePlanta = ?,
                 apelidoPlanta = ?,
                 tipo = ?
             WHERE id = ?`,
            [nomePlanta, apelidoPlanta, tipo, id]
        );

        return redirecionar(res, "/admin/configuracoes");

    } catch (erro) {

        console.error("Erro ao editar planta:", erro);

        return enviarTexto(res, "Não foi possível editar a planta.", 500);
    }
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
