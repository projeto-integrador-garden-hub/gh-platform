
import { pool } from "../database/db.js";
import * as view from "../views/views.js";
import bcrypt from "bcrypt";
import { randomUUID } from "node:crypto";
import Busboy from "busboy";
import path from "node:path";
import { mkdir, unlink, readFile, writeFile } from "node:fs/promises";
import { createWriteStream } from "node:fs";
import { pipeline } from "node:stream/promises";


const PASTA_IMAGENS_POSTS = path.resolve(
    process.cwd(),
    "public",
    "assets",
    "images",
    "posts"
);

const TIPOS_IMAGEM = {
    "image/jpeg": ".jpg",
    "image/png": ".png",
    "image/webp": ".webp",
    "image/gif": ".gif"
};

const LIMITE_IMAGEM = 5 * 1024 * 1024;
const LIMITE_IMAGENS = 5;

async function removerArquivos(arquivos = []) {
    for (const arquivo of arquivos) {
        try {
            await unlink(arquivo.caminhoCompleto);
        } catch (erro) {
            if (erro.code !== "ENOENT") {
                console.error("Erro ao remover imagem:", erro);
            }
        }
    }
}

async function verificarAssinaturaImagem(caminho, mimeType) {
    const arquivo = await readFile(caminho);

    if (mimeType === "image/jpeg") {
        return (
            arquivo.length >= 3 &&
            arquivo[0] === 0xFF &&
            arquivo[1] === 0xD8 &&
            arquivo[2] === 0xFF
        );
    }

    if (mimeType === "image/png") {
        return arquivo.subarray(0, 8).equals(
            Buffer.from([
                0x89, 0x50, 0x4E, 0x47,
                0x0D, 0x0A, 0x1A, 0x0A
            ])
        );
    }

    if (mimeType === "image/gif") {
        const assinatura = arquivo.subarray(0, 6).toString();

        return (
            assinatura === "GIF87a" ||
            assinatura === "GIF89a"
        );
    }

    if (mimeType === "image/webp") {
        return (
            arquivo.length >= 12 &&
            arquivo.subarray(0, 4).toString() === "RIFF" &&
            arquivo.subarray(8, 12).toString() === "WEBP"
        );
    }

    return false;
}

async function receberMultipart(req) {

    await mkdir(PASTA_IMAGENS_POSTS, {
        recursive: true
    });

    return new Promise((resolve, reject) => {

        const campos = {};
        const arquivos = [];
        const tarefas = [];

        let erroRecebimento = null;
        let finalizado = false;


        const busboy = Busboy({
            headers: req.headers,

            limits: {
                files: LIMITE_IMAGENS,
                fileSize: LIMITE_IMAGEM,
                fields: 10,
                parts: 15
            }
        });


        function registrarErro(erro) {

            if (!erroRecebimento) {
                erroRecebimento = erro;
            }

        }


        // =====================================
        // CAMPOS DO FORMULÁRIO
        // =====================================

        busboy.on("field", (nome, valor) => {

            campos[nome] = valor;

        });


        // =====================================
        // ARQUIVOS ENVIADOS
        // =====================================

        busboy.on("file", (nomeCampo, arquivo, informacoes) => {

            // Ignora campos de arquivo diferentes de imagens.

            if (nomeCampo !== "imagens") {

                arquivo.resume();

                return;

            }


            // Ignora campo vazio quando nenhuma imagem foi selecionada.

            if (!informacoes.filename) {

                arquivo.resume();

                return;

            }


            const mimeType = informacoes.mimeType;

            const extensao = TIPOS_IMAGEM[mimeType];


            // Valida formato.

            if (!extensao) {

                registrarErro(
                    new Error(
                        "Formato de imagem não permitido. Utilize JPG, PNG, WebP ou GIF."
                    )
                );

                arquivo.resume();

                return;

            }


            const nomeArquivo = `${randomUUID()}${extensao}`;

            const caminhoCompleto = path.join(
                PASTA_IMAGENS_POSTS,
                nomeArquivo
            );

            const caminhoBanco =
                `/assets/images/posts/${nomeArquivo}`;


            let excedeuLimite = false;


            // Verifica limite de tamanho.

            arquivo.on("limit", () => {

                excedeuLimite = true;

                registrarErro(
                    new Error(
                        "Cada imagem deve ter no máximo 5 MB."
                    )
                );

            });


            // Salva e valida a imagem.

            const tarefa = (async () => {

                try {

                    await pipeline(
                        arquivo,
                        createWriteStream(caminhoCompleto, {
                            flags: "wx"
                        })
                    );


                    if (excedeuLimite || arquivo.truncated) {

                        throw new Error(
                            "Uma imagem ultrapassou o limite de 5 MB."
                        );

                    }


                    const imagemValida =
                        await verificarAssinaturaImagem(
                            caminhoCompleto,
                            mimeType
                        );


                    if (!imagemValida) {

                        throw new Error(
                            "O arquivo enviado não é uma imagem válida."
                        );

                    }


                    arquivos.push({
                        caminhoImagem: caminhoBanco,
                        caminhoCompleto
                    });


                } catch (erro) {

                    await unlink(caminhoCompleto).catch(() => {});

                    registrarErro(erro);

                }

            })();


            tarefas.push(tarefa);

        });


        // =====================================
        // LIMITES DO BUSBOY
        // =====================================

        busboy.on("filesLimit", () => {

            registrarErro(
                new Error(
                    "Você pode enviar no máximo 5 imagens por publicação."
                )
            );

        });


        busboy.on("fieldsLimit", () => {

            registrarErro(
                new Error(
                    "Quantidade de campos ultrapassou o limite."
                )
            );

        });


        busboy.on("partsLimit", () => {

            registrarErro(
                new Error(
                    "O formulário ultrapassou o limite permitido."
                )
            );

        });


        busboy.on("error", erro => {

            registrarErro(erro);

        });


        // =====================================
        // FINALIZAÇÃO DO RECEBIMENTO
        // =====================================

        busboy.on("close", async () => {

            if (finalizado) return;

            finalizado = true;


            // Aguarda todas as imagens terminarem de ser gravadas.

            await Promise.all(tarefas);


            // Se ocorreu erro, remove os arquivos já recebidos.

            if (erroRecebimento) {

                await removerArquivos(arquivos);

                return reject(erroRecebimento);

            }


            resolve({
                campos,
                arquivos
            });

        });


        // Inicia leitura do formulário.

        req.pipe(busboy);

    });

}

function receberFormularioPlanta(req) {
    return new Promise((resolve, reject) => {
        const campos = new Map();
        let imagem = null;
        let erroArquivo = null;

        let finalizado = false;

        const busboy = Busboy({
            headers: req.headers,
            limits: {
                fileSize: 5 * 1024 * 1024,
                files: 1,
                fields: 15
            }
        });

        function rejeitar(erro) {
            if (finalizado) return;
            finalizado = true;
            reject(erro);
        }

        busboy.on("field", (nome, valor, info) => {
            if (info.valueTruncated) {
                erroArquivo = new Error("Um campo do formulário ultrapassou o limite permitido.");
                return;
            }

            campos.set(nome, valor);
        });

        busboy.on("file", (nomeCampo, arquivo, info) => {
            if (nomeCampo !== "imagemPlanta" || !info.filename) {
                arquivo.resume();
                return;
            }

            if (imagem) {
                erroArquivo = new Error("Envie apenas uma imagem.");
                arquivo.resume();
                return;
            }

            const partes = [];
            let tamanho = 0;
            let arquivoTruncado = false;

            arquivo.on("data", parte => {
                tamanho += parte.length;
                partes.push(parte);
            });

            arquivo.on("limit", () => {
                arquivoTruncado = true;
            });

            arquivo.on("end", () => {
                if (arquivoTruncado) {
                    erroArquivo = new Error("A imagem deve ter no máximo 5 MB.");
                    return;
                }

                imagem = {
                    buffer: Buffer.concat(partes),
                    mimeType: info.mimeType,
                    nomeOriginal: info.filename,
                    tamanho
                };
            });
        });

        busboy.on("filesLimit", () => {
            erroArquivo = new Error("Envie apenas uma imagem.");
        });

        busboy.on("fieldsLimit", () => {
            erroArquivo = new Error("Quantidade de campos excedida.");
        });

        busboy.on("error", erro => {
            rejeitar(erro);
        });

        busboy.on("close", () => {
            if (finalizado) return;

            if (erroArquivo) {
                rejeitar(erroArquivo);
                return;
            }

            finalizado = true;
            resolve({ campos, imagem });
        });

        req.on("aborted", () => {
            rejeitar(new Error("O envio do formulário foi interrompido."));
        });

        req.pipe(busboy);
    });
}

async function receberDados(req) {
    let corpo = "";

    for await (const parte of req) {
        corpo += parte;
    }

    return Object.fromEntries(
        new URLSearchParams(corpo)
    );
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



        
        // ========================================
// ESQUECEU A SENHA
// ========================================

// Abrir página
if (req.method === "GET" && url.pathname === "/esqueceu-senha") {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(view.esqueceuSenha());
}

// Receber e-mail
if (req.method === "POST" && url.pathname === "/esqueceu-senha") {
    try {
        const dados = await receberDados(req);

        const email = dados.email?.trim().toLowerCase();

        if (!email) {
            res.writeHead(400);
            return res.end("Informe seu e-mail.");
        }

        const [usuarios] = await pool.execute(
            "SELECT id FROM usuario WHERE email = ?",
            [email]
        );

        if (usuarios.length === 0) {
            res.writeHead(404);
            return res.end("E-mail não encontrado.");
        }

        const destino =
            `/alterar-senha?email=${encodeURIComponent(email)}`;

        res.writeHead(302, {
            Location: destino
        });

        return res.end();

    } catch (erro) {
        console.error("Erro ao solicitar alteração:", erro);

        res.writeHead(500);
        return res.end("Erro ao processar solicitação.");
    }
}


// ========================================
// ALTERAR SENHA
// ========================================

// Abrir página
if (req.method === "GET" && url.pathname === "/alterar-senha") {
    const email = url.searchParams.get("email");

    if (!email) {
        res.writeHead(302, {
            Location: "/esqueceu-senha"
        });

        return res.end();
    }

    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(view.alterarSenha(email));
}


// Receber nova senha
if (req.method === "POST" && url.pathname === "/alterar-senha") {
    try {
        const dados = await receberDados(req);

        const email = dados.email?.trim().toLowerCase();
        const senha = dados.senha;
        const confirmarSenha = dados.confirmarSenha;

        if (!email || !senha || !confirmarSenha) {
            res.writeHead(400);
            return res.end("Preencha todos os campos.");
        }

        if (senha.length < 6) {
            res.writeHead(400);
            return res.end("A senha deve ter pelo menos 6 caracteres.");
        }

        if (senha !== confirmarSenha) {
            res.writeHead(400);
            return res.end("As senhas não coincidem.");
        }

        const [usuarios] = await pool.execute(
            "SELECT id FROM usuario WHERE email = ?",
            [email]
        );

        if (usuarios.length === 0) {
            res.writeHead(404);
            return res.end("Usuário não encontrado.");
        }

        const senhaHash = await bcrypt.hash(senha, 10);

        await pool.execute(
            "UPDATE usuario SET senha = ? WHERE email = ?",
            [senhaHash, email]
        );

        res.writeHead(302, {
            Location: "/senha-alterada"
        });

        return res.end();

    } catch (erro) {
        console.error("Erro ao alterar senha:", erro);

        res.writeHead(500);
        return res.end("Erro ao alterar a senha.");
    }
}


// ========================================
// SENHA ALTERADA
// ========================================

if (req.method === "GET" && url.pathname === "/senha-alterada") {
    res.writeHead(200, {
        "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(view.senhaAlterada());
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
    descricaoCuidados,
    imagemPlanta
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

    const contentType = req.headers["content-type"] || "";
    const formularioMultipart = contentType.includes("multipart/form-data");

    let dados;
    let imagem = null;

    // =========================================
    // 1. RECEBER FORMULÁRIO
    // =========================================

    if (formularioMultipart) {
        try {
            const resultado = await receberFormularioPlanta(req);

            dados = resultado.campos;
            imagem = resultado.imagem;

        } catch (erro) {
            console.error("ERRO AO RECEBER FORMULÁRIO:", erro);

            return enviarTexto(
                res,
                erro.message || "Não foi possível receber o formulário.",
                400
            );
        }

    } else {
        dados = await lerFormulario(req);
    }

    const acao = limparTexto(dados.get("acao"));


    // =========================================
    // 2. REGAR OU PODAR PLANTA
    // =========================================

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


    // =========================================
    // 3. RECEBER DADOS DA PLANTA
    // =========================================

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


    // =========================================
    // 4. VALIDAR QUESTIONÁRIO
    // =========================================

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


    // =========================================
    // 5. VALIDAR IMAGEM
    // =========================================

    let caminhoImagem = null;
    let arquivoSalvo = null;

    if (imagem) {

        const extensoesPermitidas = {
            "image/jpeg": "jpg",
            "image/png": "png",
            "image/webp": "webp",
            "image/gif": "gif"
        };

        const extensao = extensoesPermitidas[imagem.mimeType];

        if (!extensao) {
            return enviarTexto(
                res,
                "Formato de imagem inválido. Envie JPG, PNG, WEBP ou GIF.",
                400
            );
        }

        const buffer = imagem.buffer;

        let assinaturaValida = false;

        if (imagem.mimeType === "image/jpeg") {
            assinaturaValida =
                buffer.length >= 3 &&
                buffer[0] === 0xFF &&
                buffer[1] === 0xD8 &&
                buffer[2] === 0xFF;
        }

        if (imagem.mimeType === "image/png") {
            assinaturaValida =
                buffer.length >= 8 &&
                buffer.subarray(0, 8).equals(
                    Buffer.from([
                        0x89, 0x50, 0x4E, 0x47,
                        0x0D, 0x0A, 0x1A, 0x0A
                    ])
                );
        }

        if (imagem.mimeType === "image/gif") {
            const assinatura = buffer.subarray(0, 6).toString("ascii");

            assinaturaValida =
                assinatura === "GIF87a" ||
                assinatura === "GIF89a";
        }

        if (imagem.mimeType === "image/webp") {
            assinaturaValida =
                buffer.length >= 12 &&
                buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
                buffer.subarray(8, 12).toString("ascii") === "WEBP";
        }

        if (!assinaturaValida) {
            return enviarTexto(
                res,
                "O arquivo enviado não parece ser uma imagem válida.",
                400
            );
        }

        // =========================================
        // 6. SALVAR IMAGEM NO SERVIDOR
        // =========================================

        const pastaImagens = path.resolve(
            "public",
            "assets",
            "images",
            "plantas"
        );

        await mkdir(pastaImagens, {
            recursive: true
        });

        const nomeArquivo = `${randomUUID()}.${extensao}`;

        arquivoSalvo = path.join(
            pastaImagens,
            nomeArquivo
        );

        caminhoImagem =
            `/assets/images/plantas/${nomeArquivo}`;

        await writeFile(
            arquivoSalvo,
            imagem.buffer,
            { flag: "wx" }
        );
    }


    // =========================================
    // 7. GERAR DESCRIÇÃO DE CUIDADOS
    // =========================================

    const descricaoCuidados =
        gerarCuidadosPlanta(nomePlanta);


    // =========================================
    // 8. CADASTRAR PLANTA NO MYSQL
    // =========================================

    try {

        await pool.query(
            `INSERT INTO plantas
             (
                nomePlanta,
                apelidoPlanta,
                tipo,
                saude,
                descricaoCuidados,
                imagemPlanta,
                usuario_id
             )
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
                nomePlanta,
                apelidoPlanta || null,
                tipo,
                saude,
                descricaoCuidados,
                caminhoImagem,
                usuario.id
            ]
        );

    } catch (erro) {

        // Se o banco falhar, remover a imagem
        // para não deixar arquivos sem cadastro.

        if (arquivoSalvo) {
            try {
                await unlink(arquivoSalvo);
            } catch (erroArquivo) {
                console.error(
                    "ERRO AO REMOVER IMAGEM:",
                    erroArquivo
                );
            }
        }

        throw erro;
    }


    // =========================================
    // 9. FINALIZAÇÃO
    // =========================================

    console.log("PLANTA CADASTRADA:", nomePlanta);
    console.log("SAÚDE:", saude);
    console.log("IMAGEM:", caminhoImagem || "Sem imagem");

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







// =============================================
// GET /feed
// =============================================

if (metodo === "GET" && caminho === "/feed") {

    if (!exigirLogin(res, usuario)) return;

    try {

        const [posts] = await pool.query(
            `SELECT
                p.*,
                u.nome AS autor,
                pl.nomePlanta,
                p.dataPost AS dataExibicao,

                (
                    SELECT COUNT(*)
                    FROM curtidas c
                    WHERE c.post_id = p.id
                ) AS totalCurtidas,

                (
                    SELECT COUNT(*)
                    FROM comentarios c
                    WHERE c.post_id = p.id
                ) AS totalComentarios,

                (
                    SELECT COUNT(*)
                    FROM curtidas c
                    WHERE c.post_id = p.id
                    AND c.usuario_id = ?
                ) AS usuarioCurtiu

            FROM posts p

            INNER JOIN usuario u
                ON u.id = p.usuario_id

            LEFT JOIN plantas pl
                ON pl.id = p.planta_id

            ORDER BY p.dataPost DESC, p.id DESC`,
            [usuario.id]
        );


        const [minhasPlantas] = await pool.query(
            `SELECT id, nomePlanta
             FROM plantas
             WHERE usuario_id = ?`,
            [usuario.id]
        );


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


        const [imagens] = await pool.query(
            `SELECT
                id,
                caminhoImagem,
                post_id
             FROM imagensPost
             ORDER BY id ASC`
        );


        // Associa comentários e imagens a cada publicação.

        for (const post of posts) {

            post.comentariosLista = comentarios.filter(
                comentario =>
                    Number(comentario.post_id) === Number(post.id)
            );

            post.imagensLista = imagens.filter(
                imagem =>
                    Number(imagem.post_id) === Number(post.id)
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



// =============================================
// POST /feed/publicar
// =============================================

if (metodo === "POST" && caminho === "/feed/publicar") {

    if (!exigirLogin(res, usuario)) return;

    let conexao;
    let arquivos = [];
    let publicacaoSalva = false;
    let transacaoIniciada = false;

    try {

        const {
            campos,
            arquivos: imagensRecebidas
        } = await receberMultipart(req);

        arquivos = imagensRecebidas;


        const descricao = limparTexto(campos.descricao);

        const plantaInformada = limparTexto(campos.planta_id);

        const plantaId = plantaInformada
            ? numeroValido(plantaInformada)
            : null;


        // Valida descrição.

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


        // Valida planta informada.

        if (plantaInformada && !plantaId) {

            return enviarTexto(
                res,
                "Planta inválida.",
                400
            );

        }


        // Confirma que a planta pertence ao usuário.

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


        // Inicia transação.

        conexao = await pool.getConnection();

        await conexao.beginTransaction();

        transacaoIniciada = true;


        // Insere publicação.

        const [resultadoPost] = await conexao.query(
            `INSERT INTO posts
                (dataPost, descricao, usuario_id, planta_id)
             VALUES (NOW(), ?, ?, ?)`,
            [
                descricao,
                usuario.id,
                plantaId
            ]
        );

        const postId = resultadoPost.insertId;


        // Insere imagens associadas à publicação.

        for (const imagem of arquivos) {

            await conexao.query(
                `INSERT INTO imagensPost
                    (caminhoImagem, post_id)
                 VALUES (?, ?)`,
                [
                    imagem.caminhoImagem,
                    postId
                ]
            );

        }


        // Confirma a publicação.

        await conexao.commit();

        transacaoIniciada = false;
        publicacaoSalva = true;


        return redirecionar(res, "/feed");


    } catch (erro) {

        if (conexao && transacaoIniciada) {

            await conexao.rollback();

            transacaoIniciada = false;

        }

        console.error("Erro ao publicar:", erro);

        return enviarTexto(
            res,
            erro.message || "Não foi possível publicar.",
            erro.status || 400
        );


    } finally {

        if (conexao) {
            conexao.release();
        }

        // Remove imagens caso a publicação não tenha sido salva.

        if (!publicacaoSalva) {
            await removerArquivos(arquivos);
        }

    }

}



// =============================================
// POST /feed/curtir
// =============================================

if (metodo === "POST" && caminho === "/feed/curtir") {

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



// =============================================
// POST /feed/comentar
// =============================================

if (metodo === "POST" && caminho === "/feed/comentar") {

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
            [
                texto,
                usuario.id,
                postId
            ]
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



// =============================================
// POST /feed/comentarios/excluir
// =============================================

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



// =============================================
// POST /feed/excluir
// =============================================

if (metodo === "POST" && caminho === "/feed/excluir") {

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


        // Confirma que a publicação pertence ao usuário.

        const [posts] = await conexao.query(
            `SELECT id
             FROM posts
             WHERE id = ?
             AND usuario_id = ?
             FOR UPDATE`,
            [
                postId,
                usuario.id
            ]
        );


        if (posts.length === 0) {

            await conexao.rollback();

            return enviarTexto(
                res,
                "Publicação não encontrada ou sem permissão.",
                404
            );

        }


        // Exclui curtidas.

        await conexao.query(
            "DELETE FROM curtidas WHERE post_id = ?",
            [postId]
        );


        // Exclui comentários.

        await conexao.query(
            "DELETE FROM comentarios WHERE post_id = ?",
            [postId]
        );


        // Exclui registros das imagens.

        await conexao.query(
            "DELETE FROM imagensPost WHERE post_id = ?",
            [postId]
        );


        // Exclui publicação.

        await conexao.query(
            `DELETE FROM posts
             WHERE id = ?
             AND usuario_id = ?`,
            [
                postId,
                usuario.id
            ]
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




        
/* ========================================
   PAINEL ADMINISTRATIVO
   ÚNICA ROTA GET: /admin
======================================== */

if (metodo === "GET" && caminho === "/admin") {

    if (!exigirAdmin(res, usuario)) return;

    try {

        // Buscar todos os indicadores em uma consulta.
        const [[indicadores]] = await pool.query(`
            SELECT
                (SELECT COUNT(*) FROM usuario) AS usuarios,
                (SELECT COUNT(*) FROM plantas) AS plantas,
                (SELECT COUNT(*) FROM posts) AS posts
        `);


        // Buscar os registros mais recentes.
        // Para usuários, a tabela apresentada não possui
        // uma coluna de data de cadastro no esquema informado.

        const [recentes] = await pool.query(`

            SELECT *
            FROM (

                SELECT
                    p.id,
                    p.descricao AS nome,
                    'Post' AS tipo,
                    u.nome AS nomeUsuario,
                    DATE_FORMAT(p.dataPost, '%d/%m/%Y') AS data,
                    p.dataPost AS dataOrdem

                FROM posts p

                LEFT JOIN usuario u
                    ON u.id = p.usuario_id


                UNION ALL


                SELECT
                    pl.id,
                    pl.nomePlanta AS nome,
                    'Planta' AS tipo,
                    u.nome AS nomeUsuario,

                    CASE
                        WHEN pl.ultimaAtualizacao IS NOT NULL
                        THEN DATE_FORMAT(
                            pl.ultimaAtualizacao,
                            '%d/%m/%Y'
                        )
                        ELSE '—'
                    END AS data,

                    pl.ultimaAtualizacao AS dataOrdem

                FROM plantas pl

                LEFT JOIN usuario u
                    ON u.id = pl.usuario_id


                UNION ALL


                SELECT
                    u.id,
                    u.nome AS nome,
                    'Usuário' AS tipo,
                    u.nome AS nomeUsuario,
                    '—' AS data,
                    NULL AS dataOrdem

                FROM usuario u

            ) AS registros

            ORDER BY
                dataOrdem IS NULL ASC,
                dataOrdem DESC

            LIMIT 8

        `);


        return enviarHTML(
            res,
            view.admin(
                {
                    usuarios: Number(indicadores.usuarios) || 0,
                    plantas: Number(indicadores.plantas) || 0,
                    posts: Number(indicadores.posts) || 0
                },
                recentes,
                usuario.id
            )
        );

    } catch (erro) {

        console.error(
            "Erro ao carregar painel administrativo:",
            erro
        );

        return enviarTexto(
            res,
            "Não foi possível carregar o painel administrativo.",
            500
        );

    }

}


/* =============================================
   EXCLUSÕES DO PAINEL ADMINISTRATIVO
   TODAS AS ROTAS UTILIZAM POST
============================================= */


// =============================================
// POST /admin/posts/excluir
// =============================================

if (metodo === "POST" && caminho === "/admin/posts/excluir") {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;

    try {
        const dados = await lerFormulario(req);
        const postId = numeroValido(dados.get("id"));

        if (!postId) {
            return enviarTexto(res, "Publicação inválida.", 400);
        }

        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [posts] = await conexao.query(
            "SELECT id FROM posts WHERE id = ? FOR UPDATE",
            [postId]
        );

        if (posts.length === 0) {
            await conexao.rollback();
            return enviarTexto(res, "Publicação não encontrada.", 404);
        }

        await conexao.query(
            "DELETE FROM comentarios WHERE post_id = ?",
            [postId]
        );

        await conexao.query(
            "DELETE FROM curtidas WHERE post_id = ?",
            [postId]
        );

        await conexao.query(
            "DELETE FROM imagensPost WHERE post_id = ?",
            [postId]
        );


        await conexao.query(
            "DELETE FROM posts WHERE id = ?",
            [postId]
        );

        await conexao.commit();

        return redirecionar(res, "/admin");

    } catch (erro) {
        if (conexao) await conexao.rollback();

        console.error("Erro ao excluir post pelo admin:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir a publicação.",
            500
        );

    } finally {
        if (conexao) conexao.release();
    }
}


// =============================================
// POST /admin/plantas/excluir
// =============================================

if (metodo === "POST" && caminho === "/admin/plantas/excluir") {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;

    try {
        const dados = await lerFormulario(req);
        const plantaId = numeroValido(dados.get("id"));

        if (!plantaId) {
            return enviarTexto(res, "Planta inválida.", 400);
        }

        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [plantas] = await conexao.query(
            "SELECT id FROM plantas WHERE id = ? FOR UPDATE",
            [plantaId]
        );

        if (plantas.length === 0) {
            await conexao.rollback();
            return enviarTexto(res, "Planta não encontrada.", 404);
        }

        // Buscar todas as publicações associadas à planta.

        const [posts] = await conexao.query(
            "SELECT id FROM posts WHERE planta_id = ?",
            [plantaId]
        );

        const postIds = posts.map(post => post.id);

        // Excluir dados dependentes das publicações.

        if (postIds.length > 0) {

            await conexao.query(
                "DELETE FROM comentarios WHERE post_id IN (?)",
                [postIds]
            );

            await conexao.query(
                "DELETE FROM curtidas WHERE post_id IN (?)",
                [postIds]
            );

            await conexao.query(
                "DELETE FROM imagensPost WHERE post_id IN (?)",
                [postIds]
            );



            await conexao.query(
                "DELETE FROM posts WHERE id IN (?)",
                [postIds]
            );
        }

        // Excluir eventos registrados para a planta.

        await conexao.query(
            "DELETE FROM eventosPlanta WHERE planta_id = ?",
            [plantaId]
        );

        // Excluir a planta.

        await conexao.query(
            "DELETE FROM plantas WHERE id = ?",
            [plantaId]
        );

        await conexao.commit();

        return redirecionar(res, "/admin");

    } catch (erro) {
        if (conexao) await conexao.rollback();

        console.error("Erro ao excluir planta pelo admin:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir a planta.",
            500
        );

    } finally {
        if (conexao) conexao.release();
    }
}


// =============================================
// POST /admin/usuarios/excluir
// =============================================

if (metodo === "POST" && caminho === "/admin/usuarios/excluir") {

    if (!exigirAdmin(res, usuario)) return;

    let conexao;

    try {
        const dados = await lerFormulario(req);
        const usuarioId = numeroValido(dados.get("id"));

        if (!usuarioId) {
            return enviarTexto(res, "Usuário inválido.", 400);
        }

        // Impedir que o administrador exclua a própria conta.

        if (Number(usuarioId) === Number(usuario.id)) {
            return enviarTexto(
                res,
                "Você não pode excluir sua própria conta.",
                403
            );
        }

        conexao = await pool.getConnection();
        await conexao.beginTransaction();

        const [usuarios] = await conexao.query(
            "SELECT id FROM usuario WHERE id = ? FOR UPDATE",
            [usuarioId]
        );

        if (usuarios.length === 0) {
            await conexao.rollback();
            return enviarTexto(res, "Usuário não encontrado.", 404);
        }

        // Buscar plantas pertencentes ao usuário.

        const [plantas] = await conexao.query(
            "SELECT id FROM plantas WHERE usuario_id = ?",
            [usuarioId]
        );

        const plantaIds = plantas.map(planta => planta.id);

        // Buscar posts criados pelo usuário e posts
        // associados às plantas pertencentes a ele.

        let posts;

        if (plantaIds.length > 0) {
            [posts] = await conexao.query(
                `SELECT id
                 FROM posts
                 WHERE usuario_id = ?
                    OR planta_id IN (?)`,
                [usuarioId, plantaIds]
            );
        } else {
            [posts] = await conexao.query(
                "SELECT id FROM posts WHERE usuario_id = ?",
                [usuarioId]
            );
        }

        const postIds = posts.map(post => post.id);

        // Excluir comentários feitos pelo usuário
        // e comentários associados aos posts que serão removidos.

        if (postIds.length > 0) {
            await conexao.query(
                `DELETE FROM comentarios
                 WHERE usuario_id = ?
                    OR post_id IN (?)`,
                [usuarioId, postIds]
            );

            await conexao.query(
                `DELETE FROM curtidas
                 WHERE usuario_id = ?
                    OR post_id IN (?)`,
                [usuarioId, postIds]
            );

            await conexao.query(
                "DELETE FROM imagensPost WHERE post_id IN (?)",
                [postIds]
            );

            await conexao.query(
                "DELETE FROM posts WHERE id IN (?)",
                [postIds]
            );

        } else {

            await conexao.query(
                "DELETE FROM comentarios WHERE usuario_id = ?",
                [usuarioId]
            );

            await conexao.query(
                "DELETE FROM curtidas WHERE usuario_id = ?",
                [usuarioId]
            );

        }

        // Excluir eventos das plantas do usuário.

        if (plantaIds.length > 0) {
            await conexao.query(
                "DELETE FROM eventosPlanta WHERE planta_id IN (?)",
                [plantaIds]
            );
        }

        // Excluir plantas.

        await conexao.query(
            "DELETE FROM plantas WHERE usuario_id = ?",
            [usuarioId]
        );

        // Excluir respostas da pesquisa.

        await conexao.query(
            "DELETE FROM pesquisa WHERE usuario_id = ?",
            [usuarioId]
        );

        // Excluir usuário por último.

        await conexao.query(
            "DELETE FROM usuario WHERE id = ?",
            [usuarioId]
        );

        await conexao.commit();

        return redirecionar(res, "/admin");

    } catch (erro) {
        if (conexao) await conexao.rollback();

        console.error("Erro ao excluir usuário pelo admin:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir o usuário.",
            500
        );

    } finally {
        if (conexao) conexao.release();
    }
}


// =============================================
// POST /admin/comentarios/excluir
// =============================================

if (
    metodo === "POST" &&
    caminho === "/admin/comentarios/excluir"
) {

    if (!exigirAdmin(res, usuario)) return;

    try {
        const dados = await lerFormulario(req);
        const comentarioId = numeroValido(dados.get("id"));

        if (!comentarioId) {
            return enviarTexto(res, "Comentário inválido.", 400);
        }

        const [resultado] = await pool.query(
            "DELETE FROM comentarios WHERE id = ?",
            [comentarioId]
        );

        if (resultado.affectedRows === 0) {
            return enviarTexto(res, "Comentário não encontrado.", 404);
        }

        return redirecionar(res, "/admin");

    } catch (erro) {
        console.error("Erro ao excluir comentário pelo admin:", erro);

        return enviarTexto(
            res,
            "Não foi possível excluir o comentário.",
            500
        );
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
