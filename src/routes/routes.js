import { pool } from "../database/db.js";
import * as view from "../views/views.js";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";



const sessoes = new Map();

const COOKIE_NAME = "gardenhub_session";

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
            throw new Error("O formulário ultrapassou o limite permitido.");
        }
    }

    return new URLSearchParams(corpo);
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

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}


async function obterUsuario(req) {
    const usuarioId = obterUsuarioId(req);

    if (!usuarioId) {
        return null;
    }

    const [usuarios] = await pool.query(
        `
        SELECT id, nome, email, admin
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

    if (!Number(usuario.admin)) {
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
                SELECT id, nome, email, senha, admin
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

            const email = limparTexto(dados.get("email")).toLowerCase();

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


        if (metodo === "GET" && caminho === "/meujardim/suasplantas") {

            if (!exigirLogin(res, usuario)) return;

            const chave = limparTexto(url.searchParams.get("chave"));
            const valor = limparTexto(url.searchParams.get("valor"));

            const filtrosPermitidos = [
                "nomePlanta",
                "apelidoPlanta",
                "tipo",
                "saude"
            ];

            let sql = `
                SELECT
                    id,
                    nomePlanta,
                    apelidoPlanta,
                    tipo,
                    saude
                FROM plantas
                WHERE usuario_id = ?
            `;

            const params = [usuario.id];

            if (
                chave &&
                valor &&
                filtrosPermitidos.includes(chave)
            ) {

                if (chave === "saude") {
                    sql += ` AND ${chave} = ?`;
                    params.push(Number(valor));
                } else {
                    sql += ` AND ${chave} LIKE ?`;
                    params.push(`%${valor}%`);
                }
            }

            sql += " ORDER BY id DESC";

            const [plantas] = await pool.query(sql, params);

            return enviarHTML(
                res,
                view.suasPlantas(plantas, chave, valor)
            );
        }

        if (metodo === "POST" && caminho === "/meujardim/suasplantas") {

            if (!exigirLogin(res, usuario)) return;

            const dados = await lerFormulario(req);

            const nomePlanta = limparTexto(dados.get("nomePlanta"));
            const apelidoPlanta = limparTexto(dados.get("apelidoPlanta"));
            const tipo = limparTexto(dados.get("tipo"));
            const saude = Number(dados.get("saude"));

            if (!nomePlanta || !tipo) {
                return enviarTexto(
                    res,
                    "Informe o nome e o tipo da planta.",
                    400
                );
            }

            if (
                !Number.isInteger(saude) ||
                saude < 0 ||
                saude > 100
            ) {
                return enviarTexto(
                    res,
                    "A saúde precisa estar entre 0 e 100.",
                    400
                );
            }

            await pool.query(
                `
                INSERT INTO plantas
                (
                    nomePlanta,
                    apelidoPlanta,
                    tipo,
                    saude,
                    usuario_id
                )
                VALUES (?, ?, ?, ?, ?)
                `,
                [
                    nomePlanta,
                    apelidoPlanta || null,
                    tipo,
                    saude,
                    usuario.id
                ]
            );

            return redirecionar(
                res,
                "/meujardim/suasplantas"
            );
        }


        if (metodo === "GET" && caminho === "/meujardim/explorar") {

            if (!exigirLogin(res, usuario)) return;

            const chave = limparTexto(url.searchParams.get("chave"));
            const valor = limparTexto(url.searchParams.get("valor"));

            const filtrosPermitidos = [
                "explorePlantaReal",
                "explorePlanta",
                "exploreTipo"
            ];

            let sql = `
                SELECT *
                FROM explorar
            `;

            const params = [];

            if (
                chave &&
                valor &&
                filtrosPermitidos.includes(chave)
            ) {

                sql += ` WHERE ${chave} LIKE ?`;

                params.push(`%${valor}%`);
            }

            sql += " ORDER BY id";

            const [plantas] = await pool.query(sql, params);

            return enviarHTML(
                res,
                view.explorar(plantas, chave, valor)
            );
        }


        if (metodo === "GET" && caminho === "/feed") {

            if (!exigirLogin(res, usuario)) return;

            const [posts] = await pool.query(
                `
                SELECT
                    p.id,
                    p.descricao,
                    p.dataPost,
                    p.reposts,
                    u.nome,
                    (
                        SELECT COUNT(*)
                        FROM curtidas c
                        WHERE c.post_id = p.id
                    ) AS curtidas,
                    (
                        SELECT COUNT(*)
                        FROM comentarios co
                        WHERE co.post_id = p.id
                    ) AS comentarios
                FROM posts p
                INNER JOIN usuario u
                    ON u.id = p.usuario_id
                ORDER BY p.dataPost DESC, p.id DESC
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
                SELECT COUNT(*) AS total
                FROM posts
                WHERE usuario_id = ?
                `,
                [usuario.id]
            );

            const [[curtidas]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM curtidas c
                INNER JOIN posts p
                    ON p.id = c.post_id
                WHERE p.usuario_id = ?
                `,
                [usuario.id]
            );

            return enviarHTML(
                res,
                view.perfil({
                    nome: usuario.nome,
                    totalPlantas: plantas.total,
                    totalPosts: posts.total,
                    totalCurtidas: curtidas.total
                })
            );
        }


        if (metodo === "GET" && caminho === "/perfil/configuracoes") {

            if (!exigirLogin(res, usuario)) return;

            return enviarHTML(
                res,
                view.configuracoes(usuario)
            );
        }

        
        if (url.pathname === "/perfil/configuracoes" && req.method === "POST") {

    try {
        const dados = await lerFormulario(req);

        const nome = dados.get("nome")?.trim();
        const email = dados.get("email")?.trim();
        const senha = dados.get("senha");

        // Identifica o usuário autenticado
        const usuarioId = req.usuario?.id;

        if (!usuarioId) {
            res.writeHead(401, { "Content-Type": "text/html; charset=utf-8" });
            return res.end("Usuário não autenticado.");
        }

        if (!nome) {
            res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
            return res.end("O nome é obrigatório.");
        }

        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
            return res.end("Informe um email válido.");
        }

        if (senha && senha.length < 6) {
            res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
            return res.end("A senha deve ter pelo menos 6 caracteres.");
        }

        // Monta a atualização somente com os campos preenchidos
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

        valores.push(usuarioId);

        const sql = `
            UPDATE usuario
            SET ${campos.join(", ")}
            WHERE id = ?
        `;

        await pool.query(sql, valores);

        res.writeHead(303, {
            Location: "/perfil"
        });

        return res.end();

    } catch (erro) {

        console.error("Erro ao atualizar configurações:", erro);

        if (erro.code === "ER_DUP_ENTRY") {
            res.writeHead(400, { "Content-Type": "text/html; charset=utf-8" });
            return res.end("Este email já está cadastrado.");
        }

        res.writeHead(500, { "Content-Type": "text/html; charset=utf-8" });
        return res.end("Erro ao salvar as configurações.");
    }
        }




        if (metodo === "GET" && caminho === "/admin") {

            if (!exigirAdmin(res, usuario)) return;

            return enviarHTML(
                res,
                view.admin()
            );
        }


        if (metodo === "GET" && caminho === "/admin/dashboard") {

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

            const [[posts]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM posts
                `
            );

            const [[comentarios]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM comentarios
                `
            );

            const [[curtidas]] = await pool.query(
                `
                SELECT COUNT(*) AS total
                FROM curtidas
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
                        posts: posts.total,
                        comentarios: comentarios.total,
                        curtidas: curtidas.total
                    },
                    usuariosEncontrados,
                    termo
                )
            );
        }


        if (metodo === "GET" && caminho === "/admin/relatorio") {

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