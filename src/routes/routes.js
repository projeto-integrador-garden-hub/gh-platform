import { pool } from "../database/db.js"
import * as view from "../views/views.js"
import bcrypt from "bcrypt"
//perguntar por lucas =  comando try e catch

async function lerFormulario(req) {
    let corpo = "";

    for await (const parte of req) {
        corpo += parte.toString();
    }

    return new URLSearchParams(corpo);
}
export async function routes(req, res) {






//perguntar por lucas = bcrypt

export async function routes(req, res) {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    )

    const chave = url.searchParams.get("chave")
    const valor = url.searchParams.get("valor")

    if (url.pathname === "/") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.home(res)

    }

    if (url.pathname === "/login") {

    try {
        const dados = await lerFormulario(req);

        const email = dados.get("email");
        const senha = dados.get("senha");

        if (!email || !senha) {
            res.writeHead(400);
            return res.end("Preencha todos os campos.");
        }

        const [usuarios] = await pool.query(
            `
            SELECT *
            FROM usuario
            WHERE email = ?
            `,
            [email]
        );

        if (usuarios.length === 0) {
            res.writeHead(401);
            return res.end("E-mail ou senha incorretos.");
        }

        const usuario = usuarios[0];

        // Compara a senha digitada com o hash do banco
        const senhaCorreta = await bcrypt.compare(
            senha,
            usuario.senha
        );

        if (!senhaCorreta) {
            res.writeHead(401);
            return res.end("E-mail ou senha incorretos.");
        }

        res.writeHead(302, {
            Location: "/home"
        });

        return res.end();

    } catch (erro) {
        console.error("Erro no login:", erro);

        res.writeHead(500);
        return res.end("Não foi possível realizar o login.");
    }
    }

    if (url.pathname === "/cadastro") {

    try {
        const dados = await lerFormulario(req);

        const nome = dados.get("nome");
        const email = dados.get("email");
        const senha = dados.get("senha");

        if (!nome || !email || !senha) {
            res.writeHead(400);
            return res.end("Preencha todos os campos.");
        }

        // Criptografa a senha antes de salvar
        const senhaHash = await bcrypt.hash(senha, 10);

        await pool.query(
            `
            INSERT INTO usuario
            (nome, email, senha)
            VALUES (?, ?, ?)
            `,
            [nome, email, senhaHash]
        );

        res.writeHead(302, {
            Location: "/login"
        });

        return res.end();

    } catch (erro) {
        console.error("Erro no cadastro:", erro);

        res.writeHead(500);
        return res.end("Não foi possível realizar o cadastro.");
    }
    }

    if (url.pathname === "/esqueceu-senha") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.esqueceuSenha(res)
    }

    
if (url.pathname === "/nova-senha") {

    try {
        const dados = await lerFormulario(req);

        const novaSenha = dados.get("novaSenha");
        const confirmarSenha = dados.get("confirmarSenha");

        if (!novaSenha || !confirmarSenha) {
            res.writeHead(400);
            return res.end("Preencha todos os campos.");
        }

        if (novaSenha !== confirmarSenha) {
            res.writeHead(400);
            return res.end("As senhas não coincidem.");
        }

        // Verifica se existe um usuário autenticado
        const usuarioId = req.session.usuarioId;

        if (!usuarioId) {
            res.writeHead(401);
            return res.end("Você precisa estar logado.");
        }

        // Criptografa a nova senha
        const novaSenhaHash = await bcrypt.hash(
            novaSenha,
            10
        );

        // Atualiza somente a senha do usuário autenticado
        await pool.query(
            `
            UPDATE usuario
            SET senha = ?
            WHERE id = ?
            `,
            [novaSenhaHash, usuarioId]
        );

        res.writeHead(302, {
            Location: "/login"
        });

        return res.end();

    } catch (erro) {
        console.error("Erro ao alterar senha:", erro);

        res.writeHead(500);
        return res.end("Não foi possível alterar a senha.");
    }
}
  

    if (url.pathname === "/senha-alterada") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.senhaAlterada(res)
    }

    if (url.pathname === "/home") {

    const [[usuario]] =
        await pool.query(
            `
            SELECT *
            FROM usuario
            WHERE id = 1
            `
        )

    res.writeHead(200, {
        "content-type":
        "text/html; charset=UTF-8"
    })

    return view.homePage(
        res,
        usuario
    )
    }

    if (url.pathname === "/meujardim") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.meuJardim(res)
    }

    if(req.method === "POST" && url.pathname=== '/meujardim/explorar'){

    }

    if (req.method === "POST" && url.pathname === "/login") {

    let body = ""

    req.on("data", chunk => {
        body += chunk
    })

    req.on("end", async () => {

        const dados =
            new URLSearchParams(body)

        const email =
            dados.get("email")

        const senha =
            dados.get("senha")

        const [usuarios] =
            await pool.query(
                `
                SELECT *
                FROM usuario
                WHERE email = ?
                `,
                [email]
            )

        if (usuarios.length === 0) {

            res.end(
                "Usuário não encontrado"
            )

            return
        }

        const usuario = usuarios[0]

        if (usuario.senha !== senha) {

            res.end(
                "Senha incorreta"
            )

            return
        }

        res.writeHead(302, {
            Location: "/home"
        })

        res.end()

    })

    return
    } 

    if (req.method === "POST" && url.pathname === "/cadastro") {

    let body = ""

    req.on("data", chunk => {
        body += chunk
    })

    req.on("end", async () => {

        const dados =
            new URLSearchParams(body)

        const nome =
            dados.get("nome")

        const email =
            dados.get("email")

        const senha =
            dados.get("senha")

        await pool.query(
            `
            INSERT INTO usuario
            (
                nome,
                email,
                senha
            )
            VALUES (?, ?, ?)
            `,
            [
                nome,
                email,
                senha
            ]
        )

        res.writeHead(302, {
            Location: "/login"
        })

        res.end()
    })

    return
    }

    if (url.pathname === "/esqueceu-senha") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.esqueceuSenha(res)
    }

    if (req.method === "POST" && url.pathname === "/nova-senha") {

    let body = ""

    req.on("data", chunk => {
        body += chunk
    })

    req.on("end", async () => {

        const dados =
            new URLSearchParams(body)

        const novaSenha =
            dados.get("novaSenha")

        const confirmarSenha =
            dados.get("confirmarSenha")

        if (
            novaSenha !== confirmarSenha
        ) {

            res.end(
                "As senhas não coincidem"
            )

            return
        }

        await pool.query(
            `
            UPDATE usuario
            SET senha = ?
            WHERE id = ?
            `,
            [
                novaSenha,
                1
            ]
        )

        res.writeHead(302, {
            Location:
                "/senha-alterada"
        })

        res.end()

    })

    return
    }    

    if (url.pathname === "/senha-alterada") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.senhaAlterada(res)
    }

    if (url.pathname === "/home") {

    const [[usuario]] =
        await pool.query(
            `
            SELECT *
            FROM usuario
            WHERE id = 1
            `
        )

    res.writeHead(200, {
        "content-type":
        "text/html; charset=UTF-8"
    })

    return view.homePage(
        res,
        usuario
    )
    }

    if (url.pathname === "/meujardim") {
            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.meuJardim(res)
    }

    if(url.pathname=== '/meujardim/explorar'){

            let sql = 'SELECT * FROM explorar'
            let params = []

            const filtrosPermitidos = [
                'explorePlantaReal',
                'explorePlanta',
                'exploreTipo'
        ]

            if (
                chave &&
                valor &&
                valor.trim() !== '' &&
                filtrosPermitidos.includes(chave)
            ) {
                sql += ` WHERE ${chave} LIKE ?`;
                params.push(`%${valor.trim()}%`);
            }

            const [rows] = await pool.query(sql, params)

            const lines = rows.map((ex) => `
                <tr>
                    <td>${ex.explorePlanta}</td>
                    <td>${ex.explorePlantaReal}</td>
                    <td>${ex.exploreTipo}</td>
                </tr>
            `).join("")

        const html = /*html*/ `
        <!DOCTYPE html>
        <html lang="pt-br">
        <head>
            <meta charset="UTF-8">
            <title>Explore</title>
        </head>
        <body>

            <h1>Procure sua próxima planta</h1>

            <form method="GET" action="/meujardim/explorar">

                <label>Pesquisar por:</label>

                <select name="chave">
                    <option value="explorePlanta">Nome popular</option>
                    <option value="explorePlantaReal">Nome fictício</option>
                    <option value="exploreTipo">Tipo</option>
                </select>

                <input
                    type="text"
                    name="valor"
                    placeholder="Digite a pesquisa"
                >

                <button type="submit">
                    Pesquisar
                </button>

            </form>

            <br>

            <table border="1">

                <tr>
                    <th>Nome popular</th>
                    <th>Nome fictício</th>
                    <th>Tipo</th>
                </tr>

                ${lines}

            </table>

            <br>

            <nav>
                <a href="/home">
                    <button>Voltar</button>
                </a>
            </nav>
            <nav>
                <a href="/meujardim/explore">
                    <button>Limpar filtro</button>
                </a>
            </nav>

        </body>
        </html>
        `


        res.writeHead(200, {
            "content-type": "text/html"
        })

        res.end(html)
        return 
    }

    if (req.method === "POST" && url.pathname === '/meujardim/suasplantas'){

        resposta.writeHead(200, {
            "content-type": "text/html"
        })

        resposta.end(html)
        return 
    }

    if (url.pathname === '/meujardim/suasplantas'){

        let sql = 'SELECT * FROM plantas'
    let params = []

    const filtrosPermitidos = [
        'nomePlanta',
        'apelidoPlanta',
        'tipo',
        'saude'
    ]

    if (
        chave &&
        valor &&
        filtrosPermitidos.includes(chave)
    ) {
        sql += ` WHERE ${chave} LIKE ?`
        params.push(`%${valor}%`)
    }

    const [rows] = await pool.query(sql, params)

    const lines = rows.map((pl) => `
        <tr>
            <td>${pl.nomePlanta}</td>
            <td>${pl.apelidoPlanta}</td>
            <td>${pl.tipo}</td>
            <td>${pl.saude}</td>
        </tr>
    `).join("")

    const html = /*html*/ `
    <!DOCTYPE html>
    <html lang="pt-br">
    <head>
        <meta charset="UTF-8">
        <title>Suas Plantas</title>
    </head>
    <body>

        <h1>Suas Plantas</h1>

        <form method="GET" action="/meujardim/suasplantas">

            <label>Pesquisar por:</label>

            <select name="chave">
                <option value="nomePlanta">Nome</option>
                <option value="apelidoPlanta">Apelido</option>
                <option value="tipo">Tipo</option>
                <option value="saude">Saúde</option>
            </select>

            <input
                type="text"
                name="valor"
                placeholder="Digite a pesquisa"
            >

            <button type="submit">
                Pesquisar
            </button>

        </form>

        <br>

        <table border="1">

            <tr>
                <th>Nome</th>
                <th>Apelido</th>
                <th>Tipo</th>
                <th>Saúde</th>
            </tr>

            ${lines}

        </table>

        <br>

        <nav>
            <a href="/home">
                <button>Voltar</button>
            </a>
        </nav>
        <nav>
            <a href="/meujardim/suasplantas">
                <button>Limpar filtro</button>
            </a>
        </nav>

    </body>
    </html>
    `


    res.writeHead(200, {
        "content-type": "text/html"
    })

    res.end(html)

    resposta.writeHead(200, {
        "content-type": "text/html"
    })

    resposta.end(html)

    return
    }

    if (url.pathname === "/feed") {

        const [posts] =
                await pool.query(
                    `
                    SELECT
                        p.id,
                        p.descricao,
                        p.dataPost,
                        p.reposts,
                        u.nome

                    FROM posts p

                    JOIN usuario u
                    ON u.id = p.usuario_id

                    ORDER BY p.dataPost DESC
                    `
                )

            return view.feed(
                res,
                posts
            )

    }

    if (url.pathname === "/perfil") {

        const usuarioId = 1

        const [[plantas]] =
            await pool.query(
            `
            SELECT COUNT(*) total
            FROM plantas
            WHERE usuario_id = ?
            `,
            [usuarioId]
        )

        const [[posts]] =
            await pool.query(
            `
            SELECT COUNT(*) total
            FROM posts
            WHERE usuario_id = ?
            `,
            [usuarioId]
        )

        const [[curtidas]] =
            await pool.query(
                `
                SELECT COUNT(*) total

                FROM curtidas c

                JOIN posts p
                ON p.id = c.post_id

                WHERE p.usuario_id = ?
                `,
                [usuarioId]
            )

        return view.perfil(
            res,
            {
                totalPlantas:
                    plantas.total,

                totalPosts:
                    posts.total,

                totalCurtidas:
                    curtidas.total
            }
        )   

    }


    if (req.method === "POST" && url.pathname === "/perfil/configuracoes") {

    if (url.pathname === "/perfil/configuracoes") {

            res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
            return view.configuracoes(res)
    }

    if (url.pathname === "/admin") {
            const [[usuario]] =
                await pool.query(
                `
                SELECT *
                FROM usuario
                WHERE id = 1
                `
        )
            
            if (!usuario.admin) {
                res.writeHead(403)
                return res.end("Acesso negado")
            }else{
                res.writeHead(200, {"content-type": "text/html; charset=UTF-8"})
                return view.admin(res)
            }
    }

    if ( url.pathname === "/admin/dashboard") {

            const [[usuarios]] =
                await pool.query(
                    `
                    SELECT COUNT(*) total
                    FROM usuario
                    `
                )

            const [[plantas]] =
                await pool.query(
                    `
                    SELECT COUNT(*) total
                    FROM plantas
                    `
                )

            const [[posts]] =
                await pool.query(
                    `
                    SELECT COUNT(*) total
                    FROM posts
                    `
                )

            const [[comentarios]] =
                await pool.query(
                    `
                    SELECT COUNT(*) total
                    FROM comentarios
                    `
                )

            const [[curtidas]] =
                await pool.query(
                    `
                    SELECT COUNT(*) total
                    FROM curtidas
                    `
                )

            return view.dashboard(
                res,
                {
                    usuarios:
                        usuarios.total,

                    plantas:
                        plantas.total,

                    posts:
                        posts.total,

                    comentarios:
                        comentarios.total,

                    curtidas:
                        curtidas.total
                }
            )

    }


    if (req.method === "POST" && url.pathname === "/admin/relatorio") {

            
        const [relatorios] =

    if (url.pathname === "/admin/relatorio") {

            const [relatorios] =

                await pool.query(
                    `
                    SELECT *
                    FROM relatorio
                    ORDER BY dataRelatorio DESC
                    `
                )

            return view.relatorio(
                res,
                relatorios
            )

            



    }
    res.writeHead(404, {"content-type": "text/html"})
    return view.notFound(res)
}