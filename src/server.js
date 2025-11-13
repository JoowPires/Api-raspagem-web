// Importa o módulo express
import express from 'express';

import buscarRoutes from './routes/buscar.js';

// Cria uma instância da aplicação Express
const app = express();



// Importa dotenv
import dotenv from 'dotenv';
dotenv.config();

app.use(express.json()); // para entender JSON

// Define a porta em que o servidor irá rodar
const port = 3000;
app.use('/buscar', buscarRoutes);

// Define uma rota simples para a raiz (/)
app.get('/', (req, res) => {
  res.send('Olá, mundo! Meu servidor Express está funcionando!');
});

// Inicia o servidor e o faz escutar na porta definida
app.listen(port, () => {
  console.log(`Servidor rodando em http://localhost:${port}`);
});
