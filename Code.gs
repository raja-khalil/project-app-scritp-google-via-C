/**
 * Sistema de Cadastro de Procedimentos de Unidades de Saúde
 * Backend Principal - Google Apps Script
 *
 * Este arquivo contém as funções principais expostas para o frontend
 */

// ==================== FUNÇÕES DE INTERFACE WEB ====================

/**
 * Retorna a página HTML do formulário
 * Função principal que é chamada quando o web app é acessado
 */
function doGet(e) {
  try {
    // Inicializa a aba de dados se necessário
    initializeDadosCadastradosSheet();

    // Cria o template HTML
    const template = HtmlService.createTemplateFromFile('index');

    // Avalia o template
    const html = template.evaluate()
      .setTitle('Cadastro de Procedimentos - Unidades de Saúde')
      .setFaviconUrl('https://www.google.com/images/favicon.ico')
      .addMetaTag('viewport', 'width=device-width, initial-scale=1')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);

    return html;

  } catch (error) {
    Logger.log('Erro no doGet: ' + error.toString());

    // Retorna página de erro
    return HtmlService.createHtmlOutput(
      '<h1>Erro ao carregar aplicação</h1>' +
      '<p>' + error.message + '</p>' +
      '<p>Por favor, entre em contato com o administrador do sistema.</p>'
    );
  }
}

/**
 * Função para incluir arquivos HTML (CSS e JavaScript)
 * @param {string} filename - Nome do arquivo a ser incluído
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

// ==================== API PARA O FRONTEND ====================

/**
 * Carrega configurações iniciais para o frontend
 * @returns {Object} Configurações e dados iniciais
 */
function getInitialData() {
  try {
    return {
      success: true,
      config: {
        maxOperadores: FORM_LIMITS.MAX_OPERADORES,
        maxProfissionais: FORM_LIMITS.MAX_PROFISSIONAIS_POR_PROCEDIMENTO,
        colors: STATUS_COLORS,
        messages: MESSAGES
      },
      sheetsStatus: checkSheetsExist()
    };
  } catch (error) {
    Logger.log('Erro ao carregar dados iniciais: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Carrega todas as consultas disponíveis
 * @returns {Object} Objeto com array de consultas
 */
function getConsultas() {
  try {
    const consultas = loadConsultas();

    return {
      success: true,
      data: consultas,
      count: consultas.length
    };
  } catch (error) {
    Logger.log('Erro ao carregar consultas: ' + error.toString());
    return {
      success: false,
      error: error.message,
      data: []
    };
  }
}

/**
 * Carrega todos os exames disponíveis
 * @returns {Object} Objeto com array de exames
 */
function getExames() {
  try {
    const exames = loadExames();

    return {
      success: true,
      data: exames,
      count: exames.length
    };
  } catch (error) {
    Logger.log('Erro ao carregar exames: ' + error.toString());
    return {
      success: false,
      error: error.message,
      data: []
    };
  }
}

/**
 * Carrega procedimentos já cadastrados para uma unidade
 * @param {string} cnes - Número CNES da unidade
 * @returns {Object} Objeto com array de procedimentos cadastrados
 */
function getProcedimentosCadastrados(cnes) {
  try {
    if (!cnes || !validarCNES(cnes)) {
      return {
        success: false,
        error: 'CNES inválido',
        data: []
      };
    }

    const cadastrados = loadProcedimentosCadastrados(cnes);

    return {
      success: true,
      data: cadastrados,
      count: cadastrados.length
    };
  } catch (error) {
    Logger.log('Erro ao carregar procedimentos cadastrados: ' + error.toString());
    return {
      success: false,
      error: error.message,
      data: []
    };
  }
}

/**
 * Salva um procedimento individual
 * @param {Object} formData - Dados do formulário completo
 * @returns {Object} Resultado da operação
 */
function salvarProcedimento(formData) {
  try {
    // Valida dados da unidade
    const validacaoUnidade = validarDadosUnidade(formData);
    if (!validacaoUnidade.valid) {
      return {
        success: false,
        error: 'Dados da unidade inválidos',
        errors: validacaoUnidade.errors
      };
    }

    // Valida operadores
    if (formData.operadores) {
      for (let i = 0; i < formData.operadores.length; i++) {
        const validacaoOp = validarOperador(formData.operadores[i], i);
        if (!validacaoOp.valid) {
          return {
            success: false,
            error: 'Dados de operador inválidos',
            errors: validacaoOp.errors
          };
        }
      }
    }

    // Valida procedimento
    if (formData.tipoProcedimento === 'CONSULTA') {
      const validacao = validarConsulta(formData);
      if (!validacao.valid) {
        return {
          success: false,
          error: 'Dados da consulta inválidos',
          errors: validacao.errors
        };
      }
    } else if (formData.tipoProcedimento === 'EXAME') {
      const validacao = validarExame(formData);
      if (!validacao.valid) {
        return {
          success: false,
          error: 'Dados do exame inválidos',
          errors: validacao.errors
        };
      }
    }

    // Salva o procedimento
    const resultado = saveProcedimento(formData);

    return resultado;

  } catch (error) {
    Logger.log('Erro ao salvar procedimento: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Salva múltiplos procedimentos de uma vez
 * @param {Object} formData - Dados do formulário
 * @returns {Object} Resultado da operação
 */
function salvarMultiplosProcedimentos(formData) {
  try {
    // Valida dados da unidade
    const validacaoUnidade = validarDadosUnidade(formData.unidade);
    if (!validacaoUnidade.valid) {
      return {
        success: false,
        error: 'Dados da unidade inválidos',
        errors: validacaoUnidade.errors
      };
    }

    // Salva todos os procedimentos
    const resultado = saveMultipleProcedimentos(formData.unidade, formData.procedimentos);

    return resultado;

  } catch (error) {
    Logger.log('Erro ao salvar múltiplos procedimentos: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Verifica se um procedimento já foi cadastrado
 * @param {string} cnes - Número CNES
 * @param {string} nomeProcedimento - Nome do procedimento
 * @returns {Object} Resultado da verificação
 */
function verificarProcedimentoCadastrado(cnes, nomeProcedimento) {
  try {
    if (!cnes || !nomeProcedimento) {
      return {
        success: false,
        error: 'CNES e nome do procedimento são obrigatórios'
      };
    }

    const cadastrado = isProcedimentoCadastrado(cnes, nomeProcedimento);

    return {
      success: true,
      cadastrado: cadastrado
    };
  } catch (error) {
    Logger.log('Erro ao verificar procedimento: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Obtém estatísticas gerais do sistema
 * @returns {Object} Estatísticas
 */
function obterEstatisticas() {
  try {
    const stats = getEstatisticas();

    return {
      success: true,
      data: stats
    };
  } catch (error) {
    Logger.log('Erro ao obter estatísticas: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

// ==================== FUNÇÕES DE TESTE E SETUP ====================

/**
 * Função de teste para verificar se o script está funcionando
 */
function testConnection() {
  return {
    success: true,
    message: 'Conexão estabelecida com sucesso!',
    timestamp: new Date().toISOString()
  };
}

/**
 * Função para inicializar/reinicializar a estrutura da planilha
 */
function setupSpreadsheet() {
  try {
    // Inicializa a aba de dados
    initializeDadosCadastradosSheet();

    // Verifica se todas as abas necessárias existem
    const status = checkSheetsExist();

    const warnings = [];

    if (!status.CONSULTAS) {
      warnings.push('Aba "Consulta" não encontrada. Por favor, crie esta aba com os procedimentos na coluna C.');
    }

    if (!status.EXAMES) {
      warnings.push('Aba "Exames" não encontrada. Por favor, crie esta aba com os procedimentos na coluna C.');
    }

    if (!status.NOMENCLATURA) {
      warnings.push('Aba "Nomenclatura-Atual" não encontrada. Por favor, crie esta aba com a nomenclatura na coluna B.');
    }

    return {
      success: true,
      message: 'Setup concluído com sucesso!',
      status: status,
      warnings: warnings
    };

  } catch (error) {
    Logger.log('Erro no setup: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

/**
 * Função para obter contagem de procedimentos
 * Útil para debug e verificação
 */
function getContagemProcedimentos() {
  try {
    const consultas = loadConsultas();
    const exames = loadExames();

    return {
      success: true,
      data: {
        consultas: consultas.length,
        exames: exames.length,
        total: consultas.length + exames.length
      }
    };
  } catch (error) {
    Logger.log('Erro ao contar procedimentos: ' + error.toString());
    return {
      success: false,
      error: error.message
    };
  }
}

// ==================== FUNÇÕES DE VALIDAÇÃO (EXPOSTAS) ====================

/**
 * Valida CNES (exposta para o frontend)
 * @param {string} cnes - Número CNES
 * @returns {Object} Resultado da validação
 */
function validarCNESFrontend(cnes) {
  return {
    valid: validarCNES(cnes),
    message: validarCNES(cnes) ? 'CNES válido' : 'CNES inválido. Deve conter 7 dígitos.'
  };
}

/**
 * Valida CPF (exposta para o frontend)
 * @param {string} cpf - CPF
 * @returns {Object} Resultado da validação
 */
function validarCPFFrontend(cpf) {
  return {
    valid: validarCPF(cpf),
    message: validarCPF(cpf) ? 'CPF válido' : 'CPF inválido.'
  };
}

/**
 * Valida Email (exposta para o frontend)
 * @param {string} email - Email
 * @returns {Object} Resultado da validação
 */
function validarEmailFrontend(email) {
  return {
    valid: validarEmail(email),
    message: validarEmail(email) ? 'Email válido' : 'Email inválido.'
  };
}

/**
 * Valida Telefone (exposta para o frontend)
 * @param {string} telefone - Telefone
 * @returns {Object} Resultado da validação
 */
function validarTelefoneFrontend(telefone) {
  return {
    valid: validarTelefone(telefone),
    message: validarTelefone(telefone) ? 'Telefone válido' : 'Telefone inválido. Deve conter 10 ou 11 dígitos.'
  };
}
