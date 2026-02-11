/**
 * Utilitário para salvar orçamentos no Google Sheets via App Script
 */
const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbx5govJL6jtgK_O7cBqXYEOKD7LkljKKVaDKzGtwxSJvzPA2VBTA1ScLMfflRRYckCK/exec';

async function salvarOrcamentoGoogleSheets(dados) {
    try {
        // Mapeamento dos campos: Data, Vendedor, Cliente, Contato, Produto, Valor
        const payload = {
            Data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR'),
            Vendedor: dados.vendedor || '---',
            Cliente: dados.cliente || '---',
            Contato: dados.contato || '---',
            Produto: dados.produto || '---',
            Valor: dados.valor || 0
        };

        console.log("Enviando dados para Google Sheets:", payload);

        // O envio para Google Apps Script geralmente requer JSONP ou uma configuração específica de CORS.
        // Se você remover o 'no-cors', o seu script no Google precisa tratar o OPTIONS (CORS).
        // Por padrão, para evitar erros de bloqueio, usamos 'no-cors', mas se você quer ler a resposta,
        // o Google Script deve estar como "Qualquer pessoa" e retornar os headers corretos.
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors', // Mantido no-cors para evitar erro de redirecionamento do Google Apps Script
            headers: {
                'Content-Type': 'text/plain;charset=utf-8' // Google Apps Script prefere receber como texto para evitar problemas de CORS
            },
            body: JSON.stringify(payload)
        });

        console.log("Dados enviados para Google Sheets.");
        return true;
    } catch (error) {
        console.error("Erro ao salvar no Google Sheets:", error);
        return false;
    }
}

// Expõe globalmente
window.salvarOrcamentoGoogleSheets = salvarOrcamentoGoogleSheets;
