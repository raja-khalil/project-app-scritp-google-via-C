/**
 * Arquivo de Configuração do Sistema
 * Centraliza todas as configurações e constantes do projeto
 */

// ==================== CONFIGURAÇÕES DA PLANILHA ====================

/**
 * ID da planilha do Google Sheets
 * Extraído de: https://docs.google.com/spreadsheets/d/1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0/edit?gid=0#gid=0
 */
const SPREADSHEET_ID = '1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0';

/**
 * Nomes das abas da planilha
 */
const SHEET_NAMES = {
  CONSULTAS: 'Consulta',
  EXAMES: 'Exames',
  NOMENCLATURA: 'Nomenclatura-Atual',
  DADOS_CADASTRADOS: 'Dados-Cadastrados' // Aba que será criada para receber os dados
};

/**
 * Colunas onde estão os dados nas abas fonte
 */
const SOURCE_COLUMNS = {
  PROCEDIMENTOS: 'C', // Coluna C contém os procedimentos
  NOMENCLATURA: 'B'   // Coluna B contém a nomenclatura
};

// ==================== CONFIGURAÇÕES DO FORMULÁRIO ====================

/**
 * Limites de campos
 */
const FORM_LIMITS = {
  MAX_OPERADORES: 3,
  MAX_PROFISSIONAIS_POR_PROCEDIMENTO: 10
};

/**
 * Campos obrigatórios da unidade
 */
const REQUIRED_UNIT_FIELDS = [
  'nomeUnidade',
  'numeroCNES',
  'nomeGerente',
  'telefoneUnidade',
  'emailUnidade',
  'cpfGerente'
];

/**
 * Campos obrigatórios para cada tipo de procedimento
 */
const REQUIRED_PROCEDURE_FIELDS = {
  CONSULTA: [
    'tempoprimeiraConsulta',
    'tempoRetorno',
    'prazoNovaPrimeiraConsulta',
    'quantidadeRetornos',
    'profissionais'
  ],
  EXAME: [
    'prazoNovoPrimeiroExame',
    'tempoRealizacao',
    'profissionais'
  ]
};

// ==================== CONFIGURAÇÕES DE INTERFACE ====================

/**
 * Cores para o sistema de status
 */
const STATUS_COLORS = {
  CADASTRADO: '#4CAF50',      // Verde para procedimentos já cadastrados
  NAO_CADASTRADO: '#FFFFFF',  // Branco para não cadastrados
  SELECIONADO: '#E3F2FD',     // Azul claro para selecionados
  ERRO: '#F44336'             // Vermelho para erros
};

/**
 * Mensagens do sistema
 */
const MESSAGES = {
  SUCCESS: {
    SAVE: 'Procedimento salvo com sucesso!',
    SUBMIT: 'Formulário enviado com sucesso!',
    LOAD: 'Dados carregados com sucesso!'
  },
  ERROR: {
    SAVE: 'Erro ao salvar procedimento. Tente novamente.',
    LOAD: 'Erro ao carregar dados. Verifique a conexão.',
    VALIDATION: 'Por favor, preencha todos os campos obrigatórios.',
    CNES: 'CNES inválido. Deve conter apenas números.',
    CPF: 'CPF inválido. Verifique o formato.',
    EMAIL: 'Email inválido. Verifique o formato.'
  },
  INFO: {
    LOADING: 'Carregando...',
    SAVING: 'Salvando...',
    PROCESSING: 'Processando...'
  }
};

/**
 * Configurações de paginação para lista de procedimentos
 */
const PAGINATION = {
  ITEMS_PER_PAGE: 50,
  SHOW_SEARCH: true,
  SHOW_FILTER: true
};

// ==================== FUNÇÕES DE ACESSO ====================

/**
 * Obtém a referência da planilha
 * @returns {Spreadsheet} Objeto da planilha
 */
function getSpreadsheet() {
  return SpreadsheetApp.openById(SPREADSHEET_ID);
}

/**
 * Obtém uma aba específica da planilha
 * @param {string} sheetName - Nome da aba
 * @returns {Sheet} Objeto da aba
 */
function getSheet(sheetName) {
  const ss = getSpreadsheet();
  let sheet = ss.getSheetByName(sheetName);

  // Se a aba não existe, cria ela
  if (!sheet) {
    sheet = ss.insertSheet(sheetName);
  }

  return sheet;
}

/**
 * Verifica se todas as abas necessárias existem
 * @returns {Object} Status das abas
 */
function checkSheetsExist() {
  const ss = getSpreadsheet();
  const status = {};

  for (const [key, name] of Object.entries(SHEET_NAMES)) {
    status[key] = ss.getSheetByName(name) !== null;
  }

  return status;
}
