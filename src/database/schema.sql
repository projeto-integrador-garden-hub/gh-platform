CREATE DATABASE  GardenHub;

USE GardenHub;


CREATE TABLE usuario(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL,
    admin BOOLEAN NOT NULL DEFAULT FALSE
);



CREATE TABLE plantas(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    nomePlanta VARCHAR(100) NOT NULL,
    apelidoPlanta VARCHAR(100),
    tipo VARCHAR(50) NOT NULL,
    saude INT NOT NULL DEFAULT 100,
    usuario_id INT NOT NULL,

    FOREIGN KEY(usuario_id)
    REFERENCES usuario(id),

    CHECK(saude BETWEEN 0 AND 100)
);

ALTER TABLE plantas
ADD COLUMN descricaoCuidados TEXT;

CREATE TABLE eventosPlanta(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    tipoEvento VARCHAR(50) NOT NULL,
    dataEvento DATE NOT NULL,
    planta_id INT NOT NULL,

    FOREIGN KEY(planta_id)
    REFERENCES plantas(id)
);



CREATE TABLE posts(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    dataPost DATE NOT NULL,
    descricao VARCHAR(255),
    usuario_id INT NOT NULL,
    planta_id INT NULL,

    FOREIGN KEY(usuario_id)
    REFERENCES usuario(id),

    FOREIGN KEY(planta_id)
    REFERENCES plantas(id)
);


CREATE TABLE comentarios(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    texto VARCHAR(255) NOT NULL,
    dataComentario DATE NOT NULL,
    usuario_id INT NOT NULL,
    post_id INT NOT NULL,

    FOREIGN KEY(usuario_id)
    REFERENCES usuario(id),

    FOREIGN KEY(post_id)
    REFERENCES posts(id)
);


CREATE TABLE curtidas(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    post_id INT NOT NULL,

    FOREIGN KEY(usuario_id)
    REFERENCES usuario(id),

    FOREIGN KEY(post_id)
    REFERENCES posts(id),

    UNIQUE(usuario_id, post_id)
);

CREATE TABLE reposts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    post_id INT NOT NULL,
    dataRepost DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (usuario_id) REFERENCES usuario(id),
    FOREIGN KEY (post_id) REFERENCES posts(id),

    UNIQUE (usuario_id, post_id)
);

CREATE TABLE pesquisa(
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    resposta1 VARCHAR(100),
    resposta2 VARCHAR(100),
    resposta3 VARCHAR(100),
    resposta4 VARCHAR(100),
    usuario_id INT NOT NULL,

    FOREIGN KEY(usuario_id)
    REFERENCES usuario(id)
);



CREATE TABLE  explorar (
    id INT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    explorePlantaReal VARCHAR(100) NOT NULL,
    explorePlanta VARCHAR(100),
    exploreTipo VARCHAR(100)
);



INSERT INTO usuario
(nome, email, senha, admin)
VALUES
('Administrador', 'admin@gardenhub.com', '123456', TRUE),
('Arthur', 'arthur@gardenhub.com', '123456', FALSE),
('Maria', 'maria@gardenhub.com', '123456', FALSE);



INSERT INTO plantas
(nomePlanta, apelidoPlanta, tipo, saude, usuario_id)
VALUES
('Jiboia', 'Verdinha', 'Trepadeira', 90, 2),
('Orquídea', 'Lua da Noite', 'Ornamental', 85, 2),
('Cacto', 'Espinhoso', 'Suculenta', 100, 3);


INSERT INTO eventosPlanta
(tipoEvento, dataEvento, planta_id)
VALUES
('Rega', '2026-11-01', 1),
('Poda', '2026-11-02', 1),
('Adubação', '2026-11-03', 2);



INSERT INTO posts
(dataPost, descricao, usuario_id, planta_id)
VALUES
('2026-11-01', 'Minha planta cresceu bastante!', 2, 1),
('2026-11-02', 'Primeira flor da temporada.', 2, 2),
('2026-11-03', 'Como cuidar de cactos.', 3, 3);



INSERT INTO comentarios
(texto, dataComentario, usuario_id, post_id)
VALUES
('Parabéns pela planta!', '2026-11-02', 3, 1),
('Ficou muito bonita.', '2026-11-02', 1, 1);



INSERT INTO curtidas
(usuario_id, post_id)
VALUES
(1,1),
(2,1),
(3,1),
(1,2),
(3,2);






INSERT INTO explorar
(explorePlantaReal, explorePlanta, exploreTipo)
VALUES
('Rosa', 'Rosa vermelha', 'Ornamental'),
('Lavanda', 'Lavanda francesa', 'Medicinal'),
('Dente-de-leão', 'Dente-de-leão comum', 'Medicinal'),
('Girassol', 'Girassol gigante', 'Ornamental'),
('Hortelã', 'Hortelã-verde', 'Aromática');



SELECT * FROM usuario;

SELECT * FROM plantas;


SELECT
u.nome,
pl.nomePlanta,
pl.apelidoPlanta,
pl.tipo,
pl.saude
FROM usuario u
JOIN plantas pl
ON u.id = pl.usuario_id;


SELECT
p.id,
u.nome,
p.descricao,
p.dataPost
FROM posts p
JOIN usuario u
ON p.usuario_id = u.id;


SELECT
p.id,
p.descricao,
COUNT(c.id) AS curtidas
FROM posts p
LEFT JOIN curtidas c
ON p.id = c.post_id
GROUP BY p.id, p.descricao;



SELECT
c.texto,
u.nome
FROM comentarios c
JOIN usuario u
ON c.usuario_id = u.id;


SELECT
pl.nomePlanta,
ev.tipoEvento,
ev.dataEvento
FROM eventosPlanta ev
JOIN plantas pl
ON pl.id = ev.planta_id;



SELECT *
FROM plantas
WHERE nomePlanta LIKE '%Jiboia%';

SELECT *
FROM plantas
WHERE apelidoPlanta LIKE '%Verdinha%';

SELECT *
FROM plantas
WHERE tipo LIKE '%Suculenta%';


SELECT *
FROM explorar
WHERE explorePlanta LIKE '%Babosa%';

SELECT *
FROM explorar
WHERE exploreTipo LIKE '%Medicinal%';



SELECT COUNT(*) AS totalUsuarios
FROM usuario;

SELECT COUNT(*) AS totalPlantas
FROM plantas;

SELECT COUNT(*) AS totalPosts
FROM posts;

SELECT COUNT(*) AS totalComentarios
FROM comentarios;

SELECT COUNT(*) AS totalCurtidas
FROM curtidas;



SELECT COUNT(*) AS totalPlantas
FROM plantas
WHERE usuario_id = 2;

SELECT COUNT(*) AS totalPosts
FROM posts
WHERE usuario_id = 2;

SELECT COUNT(*) AS totalCurtidasRecebidas
FROM curtidas c
JOIN posts p
ON p.id = c.post_id
WHERE p.usuario_id = 2;


USE GardenHub;

UPDATE usuario
SET admin = 1
WHERE email = 'admin@gardenhub.com';
SELECT id, nome, email, senha, admin
FROM usuario;

SHOW COLUMNS FROM plantas;



SHOW COLUMNS FROM GardenHub.plantas;

ALTER TABLE plantas
ADD COLUMN ultimaAtualizacao DATETIME
DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE comentarios
MODIFY dataComentario DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP;

ALTER TABLE explorar
ADD COLUMN ambientes VARCHAR(255),
ADD COLUMN iluminacoes VARCHAR(255),
ADD COLUMN manutencao VARCHAR(50),
ADD COLUMN preferencia VARCHAR(100);
INSERT INTO explorar (
    explorePlantaReal,
    explorePlanta,
    exploreTipo,
    ambientes,
    iluminacoes,
    manutencao,
    preferencia
)
VALUES

-- PLANTAS ORNAMENTAIS E FOLHAGENS

(
    'Zamioculcas zamiifolia',
    'Zamioculca',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta,Tem pouca luz natural',
    'Baixa',
    'Plantas com folhagens'
),

(
    'Chlorophytum comosum',
    'Clorofito',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta',
    'Baixa',
    'Plantas com folhagens'
),

(
    'Epipremnum aureum',
    'Jiboia',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta,Tem pouca luz natural',
    'Baixa',
    'Plantas com folhagens'
),

(
    'Monstera deliciosa',
    'Costela-de-adão',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta',
    'Média',
    'Plantas com folhagens'
),

(
    'Nephrolepis exaltata',
    'Samambaia',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta',
    'Alta',
    'Plantas com folhagens'
),

(
    'Spathiphyllum wallisii',
    'Lírio-da-paz',
    'Ornamental',
    'Dentro de casa,Na varanda',
    'Recebe luz indireta,Tem pouca luz natural',
    'Média',
    'Plantas com flores'
),

(
    'Dracaena trifasciata',
    'Espada-de-são-jorge',
    'Ornamental',
    'Dentro de casa,Na varanda,No quintal ou jardim',
    'Recebe sol direto,Recebe luz indireta,Tem pouca luz natural',
    'Baixa',
    'Plantas com folhagens'
),

-- PLANTAS COM FLORES

(
    'Hibiscus rosa-sinensis',
    'Hibisco',
    'Ornamental',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto',
    'Alta',
    'Plantas com flores'
),

(
    'Petunia hybrida',
    'Petúnia',
    'Ornamental',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto',
    'Média',
    'Plantas com flores'
),

(
    'Catharanthus roseus',
    'Vinca',
    'Ornamental',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto,Recebe luz indireta',
    'Baixa',
    'Plantas com flores'
),

-- PLANTAS MEDICINAIS E AROMÁTICAS

(
    'Rosmarinus officinalis',
    'Alecrim',
    'Medicinal',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto',
    'Baixa',
    'Plantas para temperos ou chás'
),

(
    'Ocimum basilicum',
    'Manjericão',
    'Aromática',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto,Recebe luz indireta',
    'Média',
    'Plantas para temperos ou chás'
),

(
    'Petroselinum crispum',
    'Salsa',
    'Aromática',
    'No quintal ou jardim,Na varanda',
    'Recebe luz indireta',
    'Média',
    'Plantas para temperos ou chás'
),

(
    'Thymus vulgaris',
    'Tomilho',
    'Aromática',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto',
    'Baixa',
    'Plantas para temperos ou chás'
),

(
    'Melissa officinalis',
    'Erva-cidreira',
    'Medicinal',
    'No quintal ou jardim,Na varanda',
    'Recebe sol direto,Recebe luz indireta',
    'Média',
    'Plantas para temperos ou chás'
);

alter table explorar
add column imagem varchar (255);

UPDATE explorar SET imagem = '/assets/images/alecrim.jpg' WHERE id = 16;
UPDATE explorar SET imagem = '/assets/images/clorofito.jpg' WHERE id = 7;
UPDATE explorar SET imagem = '/assets/images/costela-de-adao.jpg' WHERE id = 9;
UPDATE explorar SET imagem = '/assets/images/dente-de-leao.jpg' WHERE id = 3;
UPDATE explorar SET imagem = '/assets/images/erva-cidreira.jpg' WHERE id = 20;
UPDATE explorar SET imagem = '/assets/images/espada-de-sao-jorge.png' WHERE id = 12;
UPDATE explorar SET imagem = '/assets/images/girassol.jpg' WHERE id = 4;
UPDATE explorar SET imagem = '/assets/images/hibisco.jpg' WHERE id = 13;
UPDATE explorar SET imagem = '/assets/images/hortela.jpg' WHERE id = 5;
UPDATE explorar SET imagem = '/assets/images/jiboia.svg' WHERE id = 8;
UPDATE explorar SET imagem = '/assets/images/lanvada.jpg' WHERE id = 2;
UPDATE explorar SET imagem = '/assets/images/lirio-da-paz.jpg' WHERE id = 11;
UPDATE explorar SET imagem = '/assets/images/manjericao.jpg' WHERE id = 17;
UPDATE explorar SET imagem = '/assets/images/petunia.jpg' WHERE id = 14;
UPDATE explorar SET imagem = '/assets/images/rosa-vermelha.jpg' WHERE id = 1;
UPDATE explorar SET imagem = '/assets/images/salsa.jpg' WHERE id = 18;
UPDATE explorar SET imagem ='/assets/images/samambaia.jpg' where id=10;
UPDATE explorar SET imagem = '/assets/images/tomilho.jpg' WHERE id = 19;
UPDATE explorar SET imagem = '/assets/images/vinca.jpg' WHERE id = 15;
UPDATE explorar SET imagem = '/assets/images/zamioculca.jpg' WHERE id = 6;

ALTER TABLE usuario
ADD COLUMN sobreMim TEXT NULL;

CREATE TABLE tokens_recuperacao (
    id INT AUTO_INCREMENT PRIMARY KEY,

    usuario_id INT NOT NULL,

    token_hash CHAR(64) NOT NULL UNIQUE,

    expiracao DATETIME NOT NULL,

    utilizado BOOLEAN DEFAULT FALSE,

    FOREIGN KEY (usuario_id)
    REFERENCES usuario(id)
    ON DELETE CASCADE
);