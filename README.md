# 🎨 Estoque Loja – Projeto Fullstack

## Sobre o projeto

Este foi meu primeiro projeto Fullstack desenvolvido com integração completa entre Frontend, Backend e Banco de Dados Usando Express.

A aplicação foi criada com foco em gerenciamento de estoque para uma loja de tintas, permitindo cadastrar, visualizar, filtrar, consumir e remover produtos.

O projeto teve como objetivo aplicar conceitos reais de desenvolvimento web, desenvolvendo comunicação entre interface, API e banco de dados.

---

## Funcionalidades

✅ Cadastro de itens no estoque  
✅ Validação de dados no backend  
✅ Listagem dinâmica dos produtos  
✅ Remoção de itens  
✅ Consumo automático de estoque  
✅ Redução de quantidade via API  
✅ Remoção automática ao chegar em quantidade zero  

### Sistema de filtros:

- Marca
- Unidade
- Categoria
- Combinação de múltiplos filtros

✅ Integração Frontend ↔ Backend  
✅ API REST estruturada  

---

## Tecnologias utilizadas

### Frontend

- HTML5
- CSS3
- JavaScript

### Backend

- Node.js
- Express

### Banco de dados

- SQLite
- better-sqlite3

### Bibliotecas

- CORS

---

## Estrutura do projeto

```txt
Estoque loja/
│
├── Backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── routes/
│   │   ├── database/
│   │   └── server.js
│
└── Frontend/
    ├── index.html
    ├── style.css
    ├── script.js
```

## Endpoints

### Criar item

```http
POST /itens
```

### Listar itens

```http
GET /itens
```

### Filtrar itens

```http
GET /itens/filtro?marca=KILLING&unidade=GL
```

Parâmetros disponíveis:

- marca
- unidade
- categoria

### Consumir item

```http
PATCH /itens/:codigo/reduzir
```

### Remover item

```http
DELETE /itens/:codigo
```

---

## Aprendizados

Durante o desenvolvimento deste projeto foram praticados conceitos importantes:

- APIs REST
- Rotas e Controllers
- Métodos GET, POST, PATCH e DELETE
- Fetch API
- SQLite
- Query Params
- CORS
- Manipulação do DOM
- Eventos JavaScript
- Integração frontend e backend
- Tratamento de erros

---

## Objetivo

Este projeto marcou minha transição de estudos de programas estaticos para construção de aplicações completas, conectando interface, regras de negócio e banco de dados.

Além da funcionalidade prática, foi desenvolvido como etapa de aprendizado em desenvolvimento Fullstack.

---
