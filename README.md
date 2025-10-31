# Sistema de Cadastro de Procedimentos - Unidades de Saúde

Sistema web desenvolvido em Google Apps Script para cadastro e gerenciamento de procedimentos (consultas e exames) realizados pelas unidades de saúde.

## 📋 Índice

- [Características](#características)
- [Arquitetura do Sistema](#arquitetura-do-sistema)
- [Instalação](#instalação)
- [Configuração da Planilha](#configuração-da-planilha)
- [Como Usar](#como-usar)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [Funcionalidades](#funcionalidades)
- [Validações](#validações)
- [Suporte](#suporte)

## 🎯 Características

- ✅ Interface web moderna e responsiva
- ✅ Cadastro de 214 consultas e 2762 exames
- ✅ Sistema de busca e filtros
- ✅ Indicação visual de procedimentos já cadastrados (rótulo verde)
- ✅ Validação em tempo real de CPF, CNES, Email e Telefone
- ✅ Máscaras automáticas para campos de entrada
- ✅ Salvamento automático linha por linha
- ✅ Suporte a múltiplos profissionais por procedimento
- ✅ Campos específicos para consultas e exames
- ✅ Dados salvos em formato JSON na planilha
- ✅ UX/UI otimizada para facilidade de uso

## 🏗️ Arquitetura do Sistema

### Backend (Google Apps Script)

```
Code.gs           → Backend principal com APIs expostas
Config.gs         → Configurações e constantes
Database.gs       → Operações de leitura/escrita na planilha
Utils.gs          → Funções utilitárias e validações
```

### Frontend (HTML/CSS/JavaScript)

```
index.html        → Estrutura HTML do formulário
styles.html       → Estilos CSS (design system)
scripts.html      → Lógica JavaScript do frontend
```

## 📦 Instalação

### Passo 1: Preparar a Planilha do Google Sheets

1. Acesse a planilha: https://docs.google.com/spreadsheets/d/1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0/edit

2. Certifique-se de que a planilha contém as seguintes abas:
   - **Consulta**: Com procedimentos na coluna C (começando linha 2)
   - **Exames**: Com procedimentos na coluna C (começando linha 2)
   - **Nomenclatura-Atual**: Com nomenclatura na coluna B (começando linha 2)

3. A aba **Dados-Cadastrados** será criada automaticamente pelo sistema

### Passo 2: Criar Projeto no Google Apps Script

1. Acesse: https://script.google.com
2. Clique em "Novo projeto"
3. Dê um nome ao projeto (ex: "Sistema-Cadastro-Procedimentos")

### Passo 3: Adicionar os Arquivos

Para cada arquivo do projeto, crie um arquivo correspondente no Apps Script:

#### Arquivos .gs (Google Script)

1. **appsscript.json**
   - Clique em "Configurações" (ícone de engrenagem)
   - Ative "Mostrar arquivo de manifesto 'appsscript.json'"
   - Cole o conteúdo do arquivo `appsscript.json`

2. **Code.gs**
   - Renomeie o arquivo padrão "Code.gs" ou crie um novo
   - Cole o conteúdo do arquivo `Code.gs`

3. **Config.gs**
   - Clique em "+" ao lado de "Arquivos"
   - Escolha "Script"
   - Nomeie como "Config"
   - Cole o conteúdo do arquivo `Config.gs`

4. **Database.gs**
   - Repita o processo acima
   - Nomeie como "Database"
   - Cole o conteúdo do arquivo `Database.gs`

5. **Utils.gs**
   - Repita o processo acima
   - Nomeie como "Utils"
   - Cole o conteúdo do arquivo `Utils.gs`

#### Arquivos HTML

1. **index.html**
   - Clique em "+" ao lado de "Arquivos"
   - Escolha "HTML"
   - Nomeie como "index"
   - Cole o conteúdo do arquivo `index.html`

2. **styles.html**
   - Repita o processo acima
   - Nomeie como "styles"
   - Cole o conteúdo do arquivo `styles.html`

3. **scripts.html**
   - Repita o processo acima
   - Nomeie como "scripts"
   - Cole o conteúdo do arquivo `scripts.html`

### Passo 4: Configurar ID da Planilha

1. Abra o arquivo `Config.gs`
2. Localize a linha:
   ```javascript
   const SPREADSHEET_ID = '1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0';
   ```
3. Se necessário, substitua pelo ID da sua planilha (o ID está na URL da planilha)

### Passo 5: Salvar e Implantar

1. Clique em "Salvar projeto" (ícone de disquete)
2. Clique em "Implantar" > "Nova implantação"
3. Escolha o tipo: "Aplicativo da Web"
4. Configure:
   - **Descrição**: "Sistema de Cadastro v1.0"
   - **Executar como**: "Eu"
   - **Quem tem acesso**: "Qualquer pessoa" (ou conforme sua necessidade)
5. Clique em "Implantar"
6. **Copie a URL do aplicativo web** - Esta é a URL que será usada para acessar o sistema
7. Autorize as permissões necessárias

### Passo 6: Testar

1. Acesse a URL fornecida na implantação
2. O sistema deve carregar automaticamente
3. Verifique se as consultas e exames são carregados corretamente

## 📊 Configuração da Planilha

### Estrutura das Abas Fonte

#### Aba "Consulta"
```
Linha 1: Cabeçalho (opcional)
Linha 2+: Coluna C contém o nome da consulta
```

#### Aba "Exames"
```
Linha 1: Cabeçalho (opcional)
Linha 2+: Coluna C contém o nome do exame
```

#### Aba "Nomenclatura-Atual"
```
Linha 1: Cabeçalho (opcional)
Linha 2+: Coluna B contém a nomenclatura
```

### Aba "Dados-Cadastrados" (Criada Automaticamente)

Esta aba é criada automaticamente e contém os seguintes campos:

| Coluna | Campo |
|--------|-------|
| A | ID (UUID) |
| B | Data/Hora Cadastro |
| C | Nome Unidade |
| D | CNES |
| E | Nome Gerente |
| F | CPF Gerente |
| G | Telefone Unidade |
| H | Email Unidade |
| I-L | Operador 1 (Nome, Telefone, Email, CPF) |
| M-P | Operador 2 (Nome, Telefone, Email, CPF) |
| Q-T | Operador 3 (Nome, Telefone, Email, CPF) |
| U | Tipo Procedimento |
| V | Código Procedimento |
| W | Nome Procedimento |
| X | Tempo Primeira Consulta (min) |
| Y | Tempo Retorno (min) |
| Z | Prazo Nova Primeira Consulta (dias) |
| AA | Quantidade Retornos |
| AB | Prazo Novo Primeiro Exame (dias) |
| AC | Tempo Realização (min) |
| AD | Profissionais (JSON) |
| AE | Descrição Preparo |

## 🚀 Como Usar

### 1. Acesso ao Sistema

Acesse a URL fornecida durante a implantação.

### 2. Preencher Dados da Unidade (Seção 1)

Campos obrigatórios:
- Nome da Unidade
- Número CNES (7 dígitos)
- Nome do Gerente
- CPF do Gerente
- Telefone da Unidade
- Email da Unidade

**Importante**: Ao preencher o CNES e sair do campo, o sistema carregará automaticamente os procedimentos já cadastrados para essa unidade.

### 3. Informar Operadores (Seção 2)

Adicione até 3 operadores do sistema (opcional):
- Nome Completo
- Telefone
- Email
- CPF

**Nota**: Se preencher um campo de um operador, todos os campos desse operador se tornam obrigatórios.

### 4. Selecionar Procedimentos (Seção 3)

#### Consultas
- Clique na aba "Consultas"
- Use a barra de busca para filtrar
- Marque os checkboxes dos procedimentos oferecidos
- Procedimentos já cadastrados aparecem com rótulo verde

#### Exames
- Clique na aba "Exames"
- Use a barra de busca para filtrar
- Marque os checkboxes dos procedimentos oferecidos
- Procedimentos já cadastrados aparecem com rótulo verde

### 5. Detalhar Procedimentos (Seção 4)

Após selecionar os procedimentos, a seção 4 aparecerá automaticamente.

#### Para Consultas, informe:
- Tempo para primeira consulta (minutos)
- Tempo para retorno (minutos)
- Prazo para solicitar nova primeira consulta (dias)
- Quantidade de retornos possíveis no período
- Nome completo dos médicos
- Descrição do preparo (opcional)

#### Para Exames, informe:
- Prazo para novo primeiro exame (dias)
- Tempo de realização do procedimento (minutos)
- Nome completo dos profissionais (técnicos/médicos)
- Descrição do preparo (opcional)

### 6. Salvar

Você tem duas opções:

#### Opção A: Salvar Individualmente
- Clique em "Salvar Procedimento" em cada card
- O procedimento é salvo imediatamente
- O botão muda para "✓ Salvo"
- O procedimento continua visível na tela

#### Opção B: Salvar Todos
- Clique em "Salvar Todos os Procedimentos" no final
- Todos os procedimentos não salvos são enviados de uma vez
- Mensagem de confirmação é exibida

### 7. Próximos Cadastros

Após salvar:
- Os procedimentos salvos ficam marcados com rótulo verde
- Para cadastrar nova unidade, recarregue a página
- Para adicionar mais procedimentos à mesma unidade, basta selecionar novos procedimentos

## 📁 Estrutura de Arquivos

```
project-app-scritp-google-via-C/
│
├── appsscript.json          # Manifesto do Apps Script
│
├── Backend (Google Script)
│   ├── Code.gs              # API principal e funções expostas
│   ├── Config.gs            # Configurações e constantes
│   ├── Database.gs          # Operações na planilha
│   └── Utils.gs             # Validações e utilitários
│
├── Frontend (HTML)
│   ├── index.html           # Estrutura do formulário
│   ├── styles.html          # Estilos CSS
│   └── scripts.html         # Lógica JavaScript
│
└── README.md                # Documentação
```

## ⚡ Funcionalidades

### Interface

- ✅ Design moderno e responsivo
- ✅ Navegação por abas (Consultas/Exames)
- ✅ Sistema de busca em tempo real
- ✅ Feedback visual de ações
- ✅ Loading indicators
- ✅ Alertas e notificações
- ✅ Modal de confirmação

### Dados

- ✅ Validação de CPF
- ✅ Validação de CNES
- ✅ Validação de Email
- ✅ Validação de Telefone
- ✅ Máscaras automáticas
- ✅ Formatação de dados

### Procedimentos

- ✅ 214 consultas disponíveis
- ✅ 2762 exames disponíveis
- ✅ Busca e filtro
- ✅ Seleção múltipla
- ✅ Indicação de cadastrados
- ✅ Campos específicos por tipo

### Profissionais

- ✅ Múltiplos profissionais por procedimento
- ✅ Adicionar/remover dinamicamente
- ✅ Validação de preenchimento
- ✅ Armazenamento em JSON

### Salvamento

- ✅ Salvamento individual
- ✅ Salvamento em lote
- ✅ Linha por linha na planilha
- ✅ Dados da unidade replicados
- ✅ Confirmação visual

## ✅ Validações

### Campos Obrigatórios da Unidade

- Nome da Unidade (não vazio)
- CNES (7 dígitos numéricos)
- Nome do Gerente (não vazio)
- CPF do Gerente (validação matemática)
- Telefone (10 ou 11 dígitos)
- Email (formato válido)

### Campos Obrigatórios do Operador

Se algum campo for preenchido, todos se tornam obrigatórios:
- Nome
- Telefone (validado)
- Email (validado)
- CPF (validado)

### Campos Obrigatórios da Consulta

- Tempo primeira consulta > 0
- Tempo retorno > 0
- Prazo nova primeira consulta > 0
- Quantidade retornos ≥ 0
- Pelo menos 1 profissional

### Campos Obrigatórios do Exame

- Prazo novo primeiro exame > 0
- Tempo realização > 0
- Pelo menos 1 profissional

## 🔧 Manutenção

### Atualizar Procedimentos

1. Edite as abas "Consulta" ou "Exames" na planilha
2. Adicione/remova procedimentos na coluna C
3. Recarregue o formulário web
4. Os procedimentos serão atualizados automaticamente

### Fazer Nova Implantação

Após fazer alterações no código:

1. Clique em "Implantar" > "Gerenciar implantações"
2. Clique no ícone de edição (lápis) da implantação atual
3. Clique em "Nova versão"
4. Adicione uma descrição (ex: "v1.1 - Correções")
5. Clique em "Implantar"
6. A URL permanece a mesma

### Logs e Debug

Para visualizar logs:

1. No Apps Script, clique em "Execuções"
2. Veja o histórico de execuções
3. Clique em uma execução para ver logs detalhados
4. Use `Logger.log()` para adicionar logs personalizados

## 📊 Estatísticas

O sistema registra automaticamente:
- Total de procedimentos cadastrados
- Total de unidades cadastradas
- Total de consultas
- Total de exames

Para visualizar estatísticas, use a função `obterEstatisticas()` no backend.

## 🐛 Solução de Problemas

### O formulário não carrega

1. Verifique se todas as permissões foram concedidas
2. Abra o console do navegador (F12) e veja erros
3. Verifique se o ID da planilha está correto em `Config.gs`

### Procedimentos não aparecem

1. Verifique se as abas "Consulta" e "Exames" existem
2. Verifique se os dados estão na coluna C
3. Verifique se há dados a partir da linha 2

### Erro ao salvar

1. Verifique se todos os campos obrigatórios estão preenchidos
2. Verifique as validações de CPF, CNES, etc.
3. Veja os logs no Apps Script

### Procedimentos cadastrados não aparecem em verde

1. Verifique se o CNES foi preenchido corretamente
2. Saia do campo CNES após preencher
3. Aguarde alguns segundos para o carregamento

## 📞 Suporte

Para suporte, entre em contato com o administrador do sistema ou abra uma issue no repositório do projeto.

## 🔐 Segurança

- O sistema usa as permissões do Google Apps Script
- Dados são armazenados no Google Sheets
- Validações são feitas tanto no frontend quanto no backend
- Inputs são sanitizados antes do salvamento

## 📝 Licença

Este projeto foi desenvolvido para uso interno do sistema de saúde.

## 🎉 Créditos

Sistema desenvolvido com Google Apps Script, HTML5, CSS3 e JavaScript.

---

**Versão**: 1.0.0
**Última atualização**: Outubro 2025
