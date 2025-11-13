// 🧠 Armazenamento em memória (enquanto o servidor estiver ligado)
const cache = {};

// ⏱️ Tempo de expiração em milissegundos (10 minutos = 600.000 ms)
const TEMPO_EXPIRACAO = 600000;

function set(item, dados) {
    cache[item] = {
        dados,
        salvoEm: Date.now() // Marca o tempo em que foi salvo
    };

    console.log(`Cache atualizado para o item: ${item}`);
}

// ⏳ Verifica se o cache expirou
function isExpired(item) {
    const entrada = cache[item];
    if (!entrada) return true; // Não existe no cache

    const tempopassado = Date.now() - entrada.salvoEm;
    return tempopassado > TEMPO_EXPIRACAO;
}

function get(item) {
    const entrada = cache[item];

    // ❌ Se não existe, retorna null
    if (!entrada) {
        return null;
    }

    // ⏳ Se expirou, remove e retorna null
    if (isExpired(item)) {
        delete cache[item];
        return null;
    }

    // ✅ Se ainda é válido, retorna os dados
    console.log(`♻️ Retornando resultado do cache para: "${item}"`);
    return entrada.dados;
}


export default { get, set, isExpired };