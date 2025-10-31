/**
 * Funções Utilitárias
 * Contém funções auxiliares para validação, formatação e processamento de dados
 */

// ==================== VALIDAÇÕES ====================

/**
 * Valida número CNES (deve ter 7 dígitos)
 * @param {string} cnes - Número CNES
 * @returns {boolean} True se válido
 */
function validarCNES(cnes) {
  if (!cnes) return false;

  // Remove caracteres não numéricos
  const cnesLimpo = cnes.toString().replace(/\D/g, '');

  // CNES deve ter 7 dígitos
  return cnesLimpo.length === 7;
}

/**
 * Valida CPF
 * @param {string} cpf - CPF a ser validado
 * @returns {boolean} True se válido
 */
function validarCPF(cpf) {
  if (!cpf) return false;

  // Remove caracteres não numéricos
  cpf = cpf.toString().replace(/\D/g, '');

  // Verifica se tem 11 dígitos
  if (cpf.length !== 11) return false;

  // Verifica se todos os dígitos são iguais
  if (/^(\d)\1{10}$/.test(cpf)) return false;

  // Valida primeiro dígito verificador
  let soma = 0;
  for (let i = 0; i < 9; i++) {
    soma += parseInt(cpf.charAt(i)) * (10 - i);
  }
  let resto = 11 - (soma % 11);
  let digitoVerificador1 = resto >= 10 ? 0 : resto;

  if (digitoVerificador1 !== parseInt(cpf.charAt(9))) return false;

  // Valida segundo dígito verificador
  soma = 0;
  for (let i = 0; i < 10; i++) {
    soma += parseInt(cpf.charAt(i)) * (11 - i);
  }
  resto = 11 - (soma % 11);
  let digitoVerificador2 = resto >= 10 ? 0 : resto;

  if (digitoVerificador2 !== parseInt(cpf.charAt(10))) return false;

  return true;
}

/**
 * Valida email
 * @param {string} email - Email a ser validado
 * @returns {boolean} True se válido
 */
function validarEmail(email) {
  if (!email) return false;

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

/**
 * Valida telefone brasileiro
 * @param {string} telefone - Telefone a ser validado
 * @returns {boolean} True se válido
 */
function validarTelefone(telefone) {
  if (!telefone) return false;

  // Remove caracteres não numéricos
  const telefoneLimpo = telefone.toString().replace(/\D/g, '');

  // Telefone deve ter 10 ou 11 dígitos (com DDD)
  return telefoneLimpo.length === 10 || telefoneLimpo.length === 11;
}

/**
 * Valida dados da unidade
 * @param {Object} data - Dados da unidade
 * @returns {Object} Resultado da validação
 */
function validarDadosUnidade(data) {
  const errors = [];

  // Campos obrigatórios
  if (!data.nomeUnidade || data.nomeUnidade.trim() === '') {
    errors.push('Nome da unidade é obrigatório');
  }

  if (!data.numeroCNES || !validarCNES(data.numeroCNES)) {
    errors.push('CNES inválido ou não informado');
  }

  if (!data.nomeGerente || data.nomeGerente.trim() === '') {
    errors.push('Nome do gerente é obrigatório');
  }

  if (!data.cpfGerente || !validarCPF(data.cpfGerente)) {
    errors.push('CPF do gerente inválido ou não informado');
  }

  if (!data.telefoneUnidade || !validarTelefone(data.telefoneUnidade)) {
    errors.push('Telefone da unidade inválido ou não informado');
  }

  if (!data.emailUnidade || !validarEmail(data.emailUnidade)) {
    errors.push('Email da unidade inválido ou não informado');
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Valida dados de um operador
 * @param {Object} operador - Dados do operador
 * @param {number} index - Índice do operador
 * @returns {Object} Resultado da validação
 */
function validarOperador(operador, index) {
  const errors = [];

  // Se pelo menos um campo foi preenchido, todos devem ser
  const hasAnyField = operador.nome || operador.telefone || operador.email || operador.cpf;

  if (hasAnyField) {
    if (!operador.nome || operador.nome.trim() === '') {
      errors.push(`Nome do operador ${index + 1} é obrigatório`);
    }

    if (!operador.telefone || !validarTelefone(operador.telefone)) {
      errors.push(`Telefone do operador ${index + 1} é inválido`);
    }

    if (!operador.email || !validarEmail(operador.email)) {
      errors.push(`Email do operador ${index + 1} é inválido`);
    }

    if (!operador.cpf || !validarCPF(operador.cpf)) {
      errors.push(`CPF do operador ${index + 1} é inválido`);
    }
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Valida dados de um procedimento (consulta)
 * @param {Object} procedimento - Dados do procedimento
 * @returns {Object} Resultado da validação
 */
function validarConsulta(procedimento) {
  const errors = [];

  if (!procedimento.tempoPrimeiraConsulta || procedimento.tempoPrimeiraConsulta <= 0) {
    errors.push('Tempo para primeira consulta é obrigatório e deve ser maior que zero');
  }

  if (!procedimento.tempoRetorno || procedimento.tempoRetorno <= 0) {
    errors.push('Tempo para retorno é obrigatório e deve ser maior que zero');
  }

  if (!procedimento.prazoNovaPrimeiraConsulta || procedimento.prazoNovaPrimeiraConsulta <= 0) {
    errors.push('Prazo para nova primeira consulta é obrigatório e deve ser maior que zero');
  }

  if (!procedimento.quantidadeRetornos || procedimento.quantidadeRetornos < 0) {
    errors.push('Quantidade de retornos é obrigatória');
  }

  if (!procedimento.profissionais || procedimento.profissionais.length === 0) {
    errors.push('Pelo menos um profissional deve ser informado');
  } else {
    procedimento.profissionais.forEach((prof, index) => {
      if (!prof.nome || prof.nome.trim() === '') {
        errors.push(`Nome do profissional ${index + 1} é obrigatório`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

/**
 * Valida dados de um procedimento (exame)
 * @param {Object} procedimento - Dados do procedimento
 * @returns {Object} Resultado da validação
 */
function validarExame(procedimento) {
  const errors = [];

  if (!procedimento.prazoNovoPrimeiroExame || procedimento.prazoNovoPrimeiroExame <= 0) {
    errors.push('Prazo para novo primeiro exame é obrigatório e deve ser maior que zero');
  }

  if (!procedimento.tempoRealizacao || procedimento.tempoRealizacao <= 0) {
    errors.push('Tempo de realização é obrigatório e deve ser maior que zero');
  }

  if (!procedimento.profissionais || procedimento.profissionais.length === 0) {
    errors.push('Pelo menos um profissional deve ser informado');
  } else {
    procedimento.profissionais.forEach((prof, index) => {
      if (!prof.nome || prof.nome.trim() === '') {
        errors.push(`Nome do profissional ${index + 1} é obrigatório`);
      }
    });
  }

  return {
    valid: errors.length === 0,
    errors: errors
  };
}

// ==================== FORMATAÇÃO ====================

/**
 * Formata CPF
 * @param {string} cpf - CPF sem formatação
 * @returns {string} CPF formatado
 */
function formatarCPF(cpf) {
  if (!cpf) return '';

  cpf = cpf.toString().replace(/\D/g, '');

  if (cpf.length !== 11) return cpf;

  return cpf.replace(/(\d{3})(\d{3})(\d{3})(\d{2})/, '$1.$2.$3-$4');
}

/**
 * Formata CNES
 * @param {string} cnes - CNES sem formatação
 * @returns {string} CNES formatado
 */
function formatarCNES(cnes) {
  if (!cnes) return '';

  return cnes.toString().replace(/\D/g, '');
}

/**
 * Formata telefone
 * @param {string} telefone - Telefone sem formatação
 * @returns {string} Telefone formatado
 */
function formatarTelefone(telefone) {
  if (!telefone) return '';

  telefone = telefone.toString().replace(/\D/g, '');

  if (telefone.length === 10) {
    return telefone.replace(/(\d{2})(\d{4})(\d{4})/, '($1) $2-$3');
  } else if (telefone.length === 11) {
    return telefone.replace(/(\d{2})(\d{5})(\d{4})/, '($1) $2-$3');
  }

  return telefone;
}

/**
 * Formata data/hora para formato brasileiro
 * @param {Date} data - Data a ser formatada
 * @returns {string} Data formatada
 */
function formatarDataHora(data) {
  if (!data) return '';

  const d = new Date(data);
  const dia = String(d.getDate()).padStart(2, '0');
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const ano = d.getFullYear();
  const hora = String(d.getHours()).padStart(2, '0');
  const minuto = String(d.getMinutes()).padStart(2, '0');

  return `${dia}/${mes}/${ano} ${hora}:${minuto}`;
}

// ==================== PROCESSAMENTO ====================

/**
 * Remove acentos e caracteres especiais de uma string
 * @param {string} str - String a ser processada
 * @returns {string} String sem acentos
 */
function removerAcentos(str) {
  if (!str) return '';

  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

/**
 * Sanitiza entrada de texto
 * @param {string} text - Texto a ser sanitizado
 * @returns {string} Texto sanitizado
 */
function sanitizeInput(text) {
  if (!text) return '';

  // Remove tags HTML
  text = text.toString().replace(/<[^>]*>/g, '');

  // Remove caracteres perigosos
  text = text.replace(/[<>\"\']/g, '');

  return text.trim();
}

/**
 * Converte array de profissionais para formato JSON
 * @param {Array} profissionais - Array de profissionais
 * @returns {string} JSON string
 */
function profissionaisToJSON(profissionais) {
  if (!profissionais || profissionais.length === 0) {
    return '[]';
  }

  return JSON.stringify(profissionais);
}

/**
 * Converte JSON string para array de profissionais
 * @param {string} json - JSON string
 * @returns {Array} Array de profissionais
 */
function JSONToProfissionais(json) {
  if (!json) return [];

  try {
    return JSON.parse(json);
  } catch (error) {
    Logger.log('Erro ao parsear JSON de profissionais: ' + error.toString());
    return [];
  }
}

// ==================== BUSCA E FILTRO ====================

/**
 * Filtra procedimentos por texto de busca
 * @param {Array} procedimentos - Array de procedimentos
 * @param {string} searchText - Texto de busca
 * @returns {Array} Procedimentos filtrados
 */
function filtrarProcedimentos(procedimentos, searchText) {
  if (!searchText || searchText.trim() === '') {
    return procedimentos;
  }

  const searchLower = removerAcentos(searchText.toLowerCase());

  return procedimentos.filter(proc => {
    const nomeLower = removerAcentos(proc.nome.toLowerCase());
    return nomeLower.includes(searchLower);
  });
}

/**
 * Ordena procedimentos por nome
 * @param {Array} procedimentos - Array de procedimentos
 * @returns {Array} Procedimentos ordenados
 */
function ordenarProcedimentos(procedimentos) {
  return procedimentos.sort((a, b) => {
    return a.nome.localeCompare(b.nome, 'pt-BR');
  });
}
