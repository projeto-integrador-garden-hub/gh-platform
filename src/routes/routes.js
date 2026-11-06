import { pool } from "../database/db.js"
import * as view from "../views/views.js"

export async function routes(req, res) {

    const url = new URL(
        req.url,
        `http://${req.headers.host}`
    )

    try {

        if (url.pathname === "/") {

           

            return view.home(res)

        }



        if (url.pathname === "/login") {

           

            return view.login(res)

        }



        if (url.pathname === "/cadastro") {

           

            return view.cadastro(res)

        }



        if (url.pathname === "/home") {

           

            return view.homePage(res)

        }


        if (url.pathname === "/meujardim") {

           

            return view.meuJardim(res)

        }


        if(url.pathname=== '/meujardim/explore'){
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

        <form method="GET" action="/meujardim/explore">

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
        'tipo'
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

            return view.perfil(
                res,
                {
                    totalPlantas:
                        plantas.total,

                    totalPosts:
                        posts.total
                }
            )

        }


        if (
            url.pathname ===
            "/perfil/configuracoes"
        ) {

            return view.configuracoes(res)

        }



        if (url.pathname === "/admin") {

            return view.admin(res)

        }


        if (
            url.pathname ===
            "/admin/dashboard"
        ) {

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



        if (
            url.pathname ===
            "/admin/relatorio"
        ) {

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


        res.writeHead(404, {
            "content-type": "text/html"
        })

        return view.notFound(res)

    }
    catch (erro) {

        console.error(
            "[ERRO NAS ROTAS]",
            erro
        )

        res.writeHead(500, {
            "content-type": "text/html"
        })

        res.end(`
            <h1>Erro interno do servidor</h1>
            <p>Tente novamente mais tarde.</p>
        `)

    }

}