/**
 * Funções de Banco de Dados
 * Gerencia todas as operações de leitura e escrita na planilha
 */

// ==================== INICIALIZAÇÃO ====================

/**
 * Inicializa a aba de dados cadastrados com cabeçalhos
 */
function initializeDadosCadastradosSheet() {
  const sheet = getSheet(SHEET_NAMES.DADOS_CADASTRADOS);

  // Verifica se já tem cabeçalho
  if (sheet.getLastRow() > 0) {
    return; // Já inicializado
  }

  // Define os cabeçalhos
  const headers = [
    'ID',
    'Data/Hora Cadastro',
    'Nome Unidade',
    'CNES',
    'Nome Gerente',
    'CPF Gerente',
    'Telefone Unidade',
    'Email Unidade',
    'Operador 1 - Nome',
    'Operador 1 - Telefone',
    'Operador 1 - Email',
    'Operador 1 - CPF',
    'Operador 2 - Nome',
    'Operador 2 - Telefone',
    'Operador 2 - Email',
    'Operador 2 - CPF',
    'Operador 3 - Nome',
    'Operador 3 - Telefone',
    'Operador 3 - Email',
    'Operador 3 - CPF',
    'Tipo Procedimento',
    'Código Procedimento',
    'Nome Procedimento',
    'Tempo Primeira Consulta (min)',
    'Tempo Retorno (min)',
    'Prazo Nova Primeira Consulta (dias)',
    'Quantidade Retornos',
    'Prazo Novo Primeiro Exame (dias)',
    'Tempo Realização (min)',
    'Profissionais (JSON)',
    'Descrição Preparo'
  ];

  sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
  sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
  sheet.setFrozenRows(1);
}

// ==================== LEITURA DE DADOS ====================

/**
 * Carrega todos os procedimentos de consultas
 * @returns {Array} Array de objetos com id e nome do procedimento
 */
function loadConsultas() {
  try {
    const sheet = getSheet(SHEET_NAMES.CONSULTAS);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return []; // Sem dados além do cabeçalho
    }

    const range = sheet.getRange(`${SOURCE_COLUMNS.PROCEDIMENTOS}2:${SOURCE_COLUMNS.PROCEDIMENTOS}${lastRow}`);
    const values = range.getValues();

    const consultas = [];
    values.forEach((row, index) => {
      if (row[0] && row[0].toString().trim() !== '') {
        consultas.push({
          id: index + 2, // ID baseado na linha (começa em 2)
          nome: row[0].toString().trim(),
          tipo: 'CONSULTA'
        });
      }
    });

    return consultas;
  } catch (error) {
    Logger.log('Erro ao carregar consultas: ' + error.toString());
    throw new Error('Erro ao carregar consultas: ' + error.message);
  }
}

/**
 * Carrega todos os procedimentos de exames
 * @returns {Array} Array de objetos com id e nome do procedimento
 */
function loadExames() {
  try {
    const sheet = getSheet(SHEET_NAMES.EXAMES);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return []; // Sem dados além do cabeçalho
    }

    const range = sheet.getRange(`${SOURCE_COLUMNS.PROCEDIMENTOS}2:${SOURCE_COLUMNS.PROCEDIMENTOS}${lastRow}`);
    const values = range.getValues();

    const exames = [];
    values.forEach((row, index) => {
      if (row[0] && row[0].toString().trim() !== '') {
        exames.push({
          id: index + 2, // ID baseado na linha (começa em 2)
          nome: row[0].toString().trim(),
          tipo: 'EXAME'
        });
      }
    });

    return exames;
  } catch (error) {
    Logger.log('Erro ao carregar exames: ' + error.toString());
    throw new Error('Erro ao carregar exames: ' + error.message);
  }
}

/**
 * Carrega nomenclatura atual para verificar procedimentos já cadastrados
 * @param {string} cnes - Número CNES da unidade
 * @returns {Array} Array com nomes dos procedimentos já cadastrados
 */
function loadProcedimentosCadastrados(cnes) {
  try {
    const sheet = getSheet(SHEET_NAMES.DADOS_CADASTRADOS);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return []; // Sem dados
    }

    // Busca na coluna D (CNES) e retorna coluna W (Nome Procedimento)
    const cnesRange = sheet.getRange(2, 4, lastRow - 1, 1).getValues(); // Coluna D
    const procedimentosRange = sheet.getRange(2, 23, lastRow - 1, 1).getValues(); // Coluna W

    const cadastrados = [];
    cnesRange.forEach((row, index) => {
      if (row[0] === cnes && procedimentosRange[index][0]) {
        cadastrados.push(procedimentosRange[index][0].toString().trim());
      }
    });

    return cadastrados;
  } catch (error) {
    Logger.log('Erro ao carregar procedimentos cadastrados: ' + error.toString());
    return [];
  }
}

/**
 * Carrega nomenclatura da aba Nomenclatura-Atual
 * @returns {Object} Objeto com mapeamento de procedimentos para nomenclatura
 */
function loadNomenclatura() {
  try {
    const sheet = getSheet(SHEET_NAMES.NOMENCLATURA);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return {};
    }

    const range = sheet.getRange(`${SOURCE_COLUMNS.NOMENCLATURA}2:${SOURCE_COLUMNS.NOMENCLATURA}${lastRow}`);
    const values = range.getValues();

    const nomenclatura = {};
    values.forEach((row, index) => {
      if (row[0] && row[0].toString().trim() !== '') {
        nomenclatura[row[0].toString().trim()] = true;
      }
    });

    return nomenclatura;
  } catch (error) {
    Logger.log('Erro ao carregar nomenclatura: ' + error.toString());
    return {};
  }
}

// ==================== ESCRITA DE DADOS ====================

/**
 * Salva um procedimento cadastrado
 * @param {Object} data - Objeto com todos os dados do formulário
 * @returns {Object} Resultado da operação
 */
function saveProcedimento(data) {
  try {
    // Inicializa a aba se necessário
    initializeDadosCadastradosSheet();

    const sheet = getSheet(SHEET_NAMES.DADOS_CADASTRADOS);
    const timestamp = new Date();
    const id = Utilities.getUuid();

    // Prepara os dados para inserção
    const rowData = [
      id,
      timestamp,
      data.nomeUnidade || '',
      data.numeroCNES || '',
      data.nomeGerente || '',
      data.cpfGerente || '',
      data.telefoneUnidade || '',
      data.emailUnidade || '',
      // Operador 1
      data.operadores && data.operadores[0] ? data.operadores[0].nome || '' : '',
      data.operadores && data.operadores[0] ? data.operadores[0].telefone || '' : '',
      data.operadores && data.operadores[0] ? data.operadores[0].email || '' : '',
      data.operadores && data.operadores[0] ? data.operadores[0].cpf || '' : '',
      // Operador 2
      data.operadores && data.operadores[1] ? data.operadores[1].nome || '' : '',
      data.operadores && data.operadores[1] ? data.operadores[1].telefone || '' : '',
      data.operadores && data.operadores[1] ? data.operadores[1].email || '' : '',
      data.operadores && data.operadores[1] ? data.operadores[1].cpf || '' : '',
      // Operador 3
      data.operadores && data.operadores[2] ? data.operadores[2].nome || '' : '',
      data.operadores && data.operadores[2] ? data.operadores[2].telefone || '' : '',
      data.operadores && data.operadores[2] ? data.operadores[2].email || '' : '',
      data.operadores && data.operadores[2] ? data.operadores[2].cpf || '' : '',
      // Dados do procedimento
      data.tipoProcedimento || '',
      data.codigoProcedimento || '',
      data.nomeProcedimento || '',
      data.tempoPrimeiraConsulta || '',
      data.tempoRetorno || '',
      data.prazoNovaPrimeiraConsulta || '',
      data.quantidadeRetornos || '',
      data.prazoNovoPrimeiroExame || '',
      data.tempoRealizacao || '',
      JSON.stringify(data.profissionais || []),
      data.descricaoPreparo || ''
    ];

    // Adiciona nova linha
    sheet.appendRow(rowData);

    Logger.log('Procedimento salvo com sucesso: ' + data.nomeProcedimento);

    return {
      success: true,
      message: MESSAGES.SUCCESS.SAVE,
      id: id,
      timestamp: timestamp
    };

  } catch (error) {
    Logger.log('Erro ao salvar procedimento: ' + error.toString());
    return {
      success: false,
      message: MESSAGES.ERROR.SAVE,
      error: error.message
    };
  }
}

/**
 * Salva múltiplos procedimentos de uma vez
 * @param {Object} unitData - Dados da unidade
 * @param {Array} procedures - Array de procedimentos
 * @returns {Object} Resultado da operação
 */
function saveMultipleProcedimentos(unitData, procedures) {
  try {
    const results = {
      success: 0,
      failed: 0,
      errors: []
    };

    procedures.forEach(procedure => {
      const data = {
        ...unitData,
        ...procedure
      };

      const result = saveProcedimento(data);

      if (result.success) {
        results.success++;
      } else {
        results.failed++;
        results.errors.push({
          procedimento: procedure.nomeProcedimento,
          erro: result.error
        });
      }
    });

    return {
      success: results.failed === 0,
      message: `${results.success} procedimento(s) salvo(s) com sucesso. ${results.failed} falha(s).`,
      details: results
    };

  } catch (error) {
    Logger.log('Erro ao salvar múltiplos procedimentos: ' + error.toString());
    return {
      success: false,
      message: MESSAGES.ERROR.SAVE,
      error: error.message
    };
  }
}

// ==================== FUNÇÕES DE VERIFICAÇÃO ====================

/**
 * Verifica se um procedimento já foi cadastrado para uma unidade
 * @param {string} cnes - Número CNES
 * @param {string} nomeProcedimento - Nome do procedimento
 * @returns {boolean} True se já cadastrado
 */
function isProcedimentoCadastrado(cnes, nomeProcedimento) {
  try {
    const cadastrados = loadProcedimentosCadastrados(cnes);
    return cadastrados.includes(nomeProcedimento);
  } catch (error) {
    Logger.log('Erro ao verificar procedimento: ' + error.toString());
    return false;
  }
}

/**
 * Obtém estatísticas dos dados cadastrados
 * @returns {Object} Objeto com estatísticas
 */
function getEstatisticas() {
  try {
    const sheet = getSheet(SHEET_NAMES.DADOS_CADASTRADOS);
    const lastRow = sheet.getLastRow();

    if (lastRow <= 1) {
      return {
        totalProcedimentos: 0,
        totalUnidades: 0,
        totalConsultas: 0,
        totalExames: 0
      };
    }

    const cnesRange = sheet.getRange(2, 4, lastRow - 1, 1).getValues();
    const tipoRange = sheet.getRange(2, 21, lastRow - 1, 1).getValues();

    const unidadesUnicas = new Set();
    let consultas = 0;
    let exames = 0;

    cnesRange.forEach((row, index) => {
      if (row[0]) {
        unidadesUnicas.add(row[0].toString());
      }
      if (tipoRange[index][0] === 'CONSULTA') {
        consultas++;
      } else if (tipoRange[index][0] === 'EXAME') {
        exames++;
      }
    });

    return {
      totalProcedimentos: lastRow - 1,
      totalUnidades: unidadesUnicas.size,
      totalConsultas: consultas,
      totalExames: exames
    };

  } catch (error) {
    Logger.log('Erro ao obter estatísticas: ' + error.toString());
    return null;
  }
}
