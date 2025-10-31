# Guia Rápido de Instalação

## Pré-requisitos

- Conta Google
- Acesso à planilha: https://docs.google.com/spreadsheets/d/1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0/edit

## Instalação em 6 Passos

### 1️⃣ Verificar Planilha

Certifique-se de que a planilha tem as abas:
- ✅ **Consulta** (procedimentos na coluna C)
- ✅ **Exames** (procedimentos na coluna C)
- ✅ **Nomenclatura-Atual** (nomenclatura na coluna B)

### 2️⃣ Criar Projeto

1. Acesse: https://script.google.com
2. Clique em **Novo projeto**
3. Nomeie: "Sistema-Cadastro-Procedimentos"

### 3️⃣ Adicionar Arquivos

#### Configurar Manifesto
1. Vá em **Configurações** (⚙️)
2. Ative **"Mostrar arquivo de manifesto 'appsscript.json'"**
3. Cole o conteúdo de `appsscript.json`

#### Arquivos Google Script (.gs)
Adicione na ordem:
1. **Code.gs** (cole o conteúdo)
2. **Config.gs** (Arquivo > Script > nomeie "Config")
3. **Database.gs** (Arquivo > Script > nomeie "Database")
4. **Utils.gs** (Arquivo > Script > nomeie "Utils")

#### Arquivos HTML
Adicione:
1. **index.html** (Arquivo > HTML > nomeie "index")
2. **styles.html** (Arquivo > HTML > nomeie "styles")
3. **scripts.html** (Arquivo > HTML > nomeie "scripts")

### 4️⃣ Configurar ID da Planilha

Em `Config.gs`, verifique a linha:
```javascript
const SPREADSHEET_ID = '1qW1jQaTxQU2Qbp20iBALazCnIfzJ48FCtdoH1CJGgf0';
```

Se necessário, substitua pelo ID da sua planilha.

### 5️⃣ Implantar

1. Clique em **Implantar** > **Nova implantação**
2. Tipo: **Aplicativo da Web**
3. Configure:
   - Descrição: "Sistema de Cadastro v1.0"
   - Executar como: **Eu**
   - Acesso: **Qualquer pessoa**
4. Clique em **Implantar**
5. **COPIE A URL** fornecida
6. Autorize as permissões

### 6️⃣ Testar

1. Acesse a URL copiada
2. Verifique se o formulário carrega
3. Teste o carregamento de consultas e exames

## ✅ Checklist de Verificação

- [ ] Planilha tem as abas necessárias
- [ ] Projeto criado no Apps Script
- [ ] Todos os arquivos (.gs e .html) foram adicionados
- [ ] ID da planilha está correto em Config.gs
- [ ] Implantação realizada com sucesso
- [ ] URL copiada e testada
- [ ] Formulário carrega corretamente
- [ ] Consultas e exames aparecem

## 🚨 Problemas Comuns

### Erro ao carregar formulário
- Verifique se autorizou todas as permissões
- Confira o ID da planilha em Config.gs
- Abra o console do navegador (F12) para ver erros

### Procedimentos não carregam
- Verifique se as abas "Consulta" e "Exames" existem
- Confirme que os dados estão na coluna C
- Certifique-se de que há dados a partir da linha 2

### Erro de permissão
- Refaça a implantação
- Autorize novamente as permissões solicitadas
- Verifique se tem acesso à planilha

## 📝 Próximos Passos

Após instalação bem-sucedida:
1. Compartilhe a URL com os usuários
2. Configure permissões de acesso conforme necessário
3. Monitore os logs em Apps Script > Execuções

## 🔄 Atualizações

Para atualizar o sistema:
1. Edite os arquivos no Apps Script
2. **Implantar** > **Gerenciar implantações**
3. Edite a implantação existente (ícone lápis)
4. Clique em **Nova versão**
5. A URL permanece a mesma

## 📚 Documentação Completa

Para mais detalhes, consulte o [README.md](README.md)

---

**Tempo estimado de instalação**: 15-20 minutos
