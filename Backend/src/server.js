const express = require('express');
const cors = require("cors");

const app = express();

app.use(cors({
    origin: "http://127.0.0.1:5500"
}));

console.log("APP ATIVO");

app.use(express.json());

const itensRoutes = require('./routes/itens');

app.use('/itens', itensRoutes);

app.get('/', (req,res)=>{
    res.send('OK');
});

app.listen(4000,()=>{
    console.log('Servidor rodando na porta 4000');
});