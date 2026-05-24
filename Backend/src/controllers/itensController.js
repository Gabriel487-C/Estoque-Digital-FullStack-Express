const db = require('../database');

exports.Criaritem = (req, res) => {
    const { nome, quantidade, unidade, codigo, marca, categoria, acabamento, referencia, base } = req.body;
     
  

    const acabamentosValidos = ['FOSCO', 'ACETINADO', 'ALTO BRILHO', 'SEMI-BRILHO'];
    const basesValidas = ['XY', 'Z', 'W' , 'LY', 'VY', 'A2', 'B2', 'C2', 'P', 'MF', 'T']; 
    const unidadesValidas = ['GL', 'BD', 'LT'];

    if (
        !nome ||
        quantidade == null || quantidade < 0 ||
        !unidade ||
        !codigo ||
        !marca ||
        !categoria ||
        !acabamento ||
        !referencia ||
        !base
    ) {
        return res.status(400).json({ erro: "Dados invalidos" });
    }

    if (!acabamentosValidos.includes(acabamento)) {
        return res.status(400).json({ erro: "Acabamento inválido" });
    }

    if (!basesValidas.includes(base)) {
        return res.status(400).json({ erro: "Base inválida" });
    }

    if (!unidadesValidas.includes(unidade)){
        return res.status(400).json({ erro: "Unidade inválida" });
    }

    const stmt = db.prepare(`
        INSERT INTO itens 
        (nome, quantidade, unidade, codigo, marca, categoria, acabamento, referencia, base)
        VALUES (?,?,?,?,?,?,?,?,?)
    `);

    try {
        stmt.run(nome, quantidade, unidade, codigo, marca, categoria, acabamento, referencia, base);
        return res.json({ sucesso: true });

    } catch (err) {
        if (err.message.includes('UNIQUE')) {
            return res.status(400).json({ erro: "Código já existe" });
        }

        return res.status(500).json({ erro: "Erro interno" });
    }
};


exports.Listaritens = (req, res) =>{
     try{
        const itens = db.prepare(`
            SELECT * FROM itens    
        `).all();

        return res.status(200).json(itens);
     }  catch (erro) {
        return res.status(500).json({ erro: 'Erro ao buscar itens' });
     } 

};

exports.ListaritensMarca = (req,res) => {
    const { marca } = req.params;

    try{
        const itens = db.prepare(`
           SELECT * FROM itens
           WHERE LOWER(marca) LIKE LOWER(?)    
        `).all(`%${marca}%`);
    

        

        return res.status(200).json(itens);
    } catch (erro) {
        return res.status(500).json({ erro: 'Erro ao buscar itens pela marca'});
    }
};

exports.ListaritensCategoria = (req,res) => {
    const { categoria } = req.params;

    try{
        const itens = db.prepare(`
            SELECT * FROM itens
            WHERE LOWER(categoria) LIKE LOWER(?)
        `).all(`%${categoria}%`);

        return res.status(200).json(itens);
    } catch (erro){
        return res.status(500).json({ erro: 'Erro ao buscar itens pela categoria'});
    }
};

exports.ListaritensUnidade = (req,res) => {
    const { unidade } = req.params;

    try{
        const itens = db.prepare(`
            SELECT * FROM itens
            WHERE LOWER(unidade) LIKE LOWER(?)
        `).all(`%${unidade}%`);

        return res.status(200).json(itens);
    } catch (erro){
        return res.status(500).json({ erro: 'Erro ao buscar itens pela Unidade'});
    }
};

exports.ReduzirQuantidade = (req, res) => {
    const { codigo } = req.params;
   

    if (!codigo){
        return res.status(400).json({ erro: 'Codigo nao existe'});
    }

    try{
        const stmt = db.prepare(`
            UPDATE itens
            SET quantidade = quantidade - 1
            WHERE codigo = ?    
        `);

        
        stmt.run(codigo); 

        const item = db.prepare(`
            SELECT *
            FROM itens
            WHERE codigo = ?
        `).get(codigo);

        return res.json(item);
        

        

    } catch (erro){
        console.error(erro);
        return res.status(500).json({ erro: 'Erro ao reduzir quantidade'});
    }

};

exports.deletaritem = (req, res) => {
    const { codigo } = req.params;

    db.prepare(`DELETE FROM itens WHERE codigo = ?`).run(codigo);
    res.json({ sucesso: true });
};

exports.FiltrarItens = (req, res) => {

    const { marca, unidade, categoria } = req.query;

    try{

        let sql = `
            SELECT *
            FROM itens
            WHERE 1=1
        `;

        const params = [];

        if(marca){
            sql += `
                AND LOWER(marca)
                LIKE LOWER(?)
            `;

            params.push(`%${marca}%`);
        }

        if(unidade){
            sql += `
                AND LOWER(unidade)
                LIKE LOWER(?)
            `;

            params.push(`%${unidade}%`);
        }

        if(categoria){
            sql += `
                AND LOWER(categoria)
                LIKE LOWER(?)
            `;

            params.push(`%${categoria}%`);
        }

        const itens =
            db.prepare(sql).all(...params);

        return res.json(itens);

    }
    catch(erro){

        console.log(erro);

        return res.status(500).json({
            erro:"Erro ao filtrar"
        });

    }

};