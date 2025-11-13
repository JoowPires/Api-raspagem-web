import express from 'express';
import cache from '../cache/cache.js';
const router = express.Router();

// Rota principal: POST /buscar
router.post('/', async (req, res) => {
  try {
    const { item } = req.body;

    // 1️⃣ Validação do campo
    if (!item || item.trim() === '') {
      return res.status(400).json({ error: 'Campo "item" é obrigatório.' });
    }
    // 2️⃣ Verifica cache
    const resultadoCache = cache.get(item);
     if (resultadoCache) {
    return res.json({
      sucesso: true,
      origem: 'cache',
      mensagem: `Resultado retornado do cache para "${item}".`,
      resultados: resultadoCache,
    });
  }
    const resultadoRaspagem = [
    { nome: `${item} - Loja A`, preco: 'R$120' },
    { nome: `${item} - Loja B`, preco: 'R$130' },
  ];
  cache.set(item, resultadoRaspagem);
   return res.json({
    sucesso: true,
    origem: 'raspagem',
    mensagem: `Resultado raspado e salvo no cache para "${item}".`,
    resultados: resultadoRaspagem,
  });
  
    // 3️⃣ Retorna resultado
    return res.status(200).json({
      sucesso: true,
      resultados: resultadosFalsos,
    });

  } catch (error) {
    console.error('Erro na rota /buscar:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

// Exporta o roteador para ser usado no server.js
export default router;