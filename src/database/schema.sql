create database GardenHub;
use GardenHub;

create table usuario(
	id int not null auto_increment primary key,
    nome varchar (100) not null,
    email varchar(100) not null unique,
    senha varchar (100) not null
);

create table plantas(
	id int not null auto_increment primary key,
    nomePlanta varchar (100),
    apelidoPlanta varchar (100),
    tipo varchar (50),
    usuario_id int not null,
    foreign key (usuario_id) references usuario(id)
);

create table registro(
	id int not null auto_increment primary key,
    dataRegistro date,
    planta_id int not null,
    foreign key (planta_id) references plantas(id)
);

create table regar(
	id int not null auto_increment primary key,
    dataRegar date,
    planta_id int not null,
    foreign key (planta_id) references plantas(id)
);

create table posts(
	id int not null auto_increment primary key,
    dataPost date,
    curtidas int default 0,
    comentarios int default 0,
    reposts int default 0,
    usuario_id int not null,
    planta_id int null,
    foreign key (usuario_id) references usuario(id),
    foreign key (planta_id) references plantas(id)
);

create table pesquisa(
	id int not null auto_increment primary key,
    resposta1 varchar (100),
    resposta2 varchar (100),
    resposta3 varchar (100),
    usuario_id int not null,
    foreign key (usuario_id) references usuario(id)
);

alter table pesquisa
add column resposta4 varchar (100);

insert into usuario(nome, email, senha) 
values ("Jair Bolsonaro","bolso22@gmail.com","rachadinha22"),
("Lula","lula13@gmail.com","vaitodomundosifude13"),
("REnan Santos","missao14@gmail.com","prendeumatou14");

select * from usuario;

insert into plantas(nomePlanta, apelidoPlanta, tipo, usuario_id)
values ("Jiboia","Verdinha","Ornamental",1),
("Orquidea","Lua-da-noite","Ornamental",2),
("Violeta-Africana","Rose","Ornamental",3);


select * from plantas;

insert into posts(dataPost, curtidas, comentarios, reposts, usuario_id, planta_id)
values ('2026-10-22','22','22','22',1, 1),
('2026-10-25','13','13','13',2,2),
('2026-08-25','14','14','14',3,3);

select * from posts;

select u.id, u.nome, u.email ,pl.id, pl.nomePlanta, pl.apelidoPlanta, pl.tipo
FROM usuario AS u
JOIN plantas AS pl ON u.id = pl.usuario_id;

create table admin(
	id int not null auto_increment primary key,
    nomeAdmin varchar (100),
    senhaAdmin varchar (100),
    emailAdmin varchar (100) UNIQUE,
    usuario_id int not null,
    foreign key (usuario_id) references usuario(id)
);

create table dashboard(
	id int not null auto_increment primary key,
    totalUsers int,
    totalPlants int,
    totalPosts int,
    denuncias int,
    bloqueios int,
    plantsVivas int,
	usersNovos int,
    totalComments int,
	usersAtivos int,
    plantsNovas int
);

create table relatorio(
	id int not null auto_increment primary key,
    dataRelatorio date,
    ocorrencia varchar (100)
);

alter table plantas
add column saude int not null;

describe plantas;