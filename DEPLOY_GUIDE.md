# 📋 Guia de Deploy - Universo do Casal

## ✅ 1. REVISÃO DE BUILD

Seu `package.json` está **perfeitamente configurado** para Vite. Seu projeto está pronto!

### Comando para gerar a pasta `dist` (produção):
```bash
npm run build
```

**O que vai acontecer:**
- Vite vai compilar seu React + Tailwind
- Vai gerar a pasta `dist/` com todos os arquivos otimizados
- Essa pasta é o que sobe para o servidor

### Para testar localmente antes de subir:
```bash
npm run preview
```

---

## 📁 2. CONFIGURAÇÃO DE DEPLOY

Seu `.gitignore` foi atualizado com as pastas essenciais:

✅ **node_modules/** → Nunca suba (muito pesado)
✅ **dist/** → Vercel gera automaticamente
✅ **.env** → Variáveis sensíveis não vão pro GitHub
✅ **.vscode/, .idea/** → Configurações locais da IDE
✅ **Arquivos do OneDrive** → desktop.ini evita problemas

**Regra de ouro:** Se está em `.gitignore`, não aparece no GitHub.

---

## 🚀 3. CHECKLIST PRÉ-GITHUB

### Antes de subir, faça isso:

- [ ] Rode `npm run build` e confirme que não há erros
- [ ] Verifique se a pasta `dist/` foi criada com sucesso
- [ ] Confirme que o `.gitignore` está na raiz do projeto
- [ ] Não tenha arquivo `.env` com dados sensíveis (ele já está ignorado)
- [ ] Verifique se `README.md` está completo (já existe no seu projeto)

**Dica:** Execute isso no terminal para testar:
```bash
npm run build && npm run preview
```

---

## 📝 4. COMANDOS GIT PARA SUBIR AO GITHUB

### Passo 1: Criar repositório no GitHub
1. Acesse [github.com](https://github.com)
2. Clique em "+" no canto superior direito → "New repository"
3. Nome: `universo-do-casal`
4. **NÃO** marque "Initialize with README" (seu já existe)
5. Clique "Create repository"
6. Copie a URL (vai parecer: `https://github.com/seu-usuario/universo-do-casal.git`)

### Passo 2: Adicionar GitHub remoto no seu projeto
No terminal do VS Code, na pasta raiz do projeto, execute:

```bash
git init
git add .
git commit -m "Projeto inicial: site do casal com futuro, galeria, mensagens e playlist"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/universo-do-casal.git
git push -u origin main
```

**Troque `SEU-USUARIO` pela sua conta GitHub**

### Passo 3: Próximos commits (depois que subir a primeira vez)
Depois disso, é só:
```bash
git add .
git commit -m "Descrição das mudanças"
git push
```

---

## ⚠️ 5. CUIDADOS COM ONEDRIVE

**Seu projeto está dentro do OneDrive. Cuidado com:**

1. **Sincronização em conflito**
   - Não trabalhe no mesmo arquivo em 2 computadores ao mesmo tempo
   - Deixe o OneDrive sincronizar antes de fazer commit

2. **Arquivos temporários**
   - OneDrive cria arquivos como `desktop.ini` (já ignorado no `.gitignore`)
   - Seu `.gitignore` cuida disso automaticamente ✅

3. **Recomendação**
   - Se possível, clone o repositório em outra pasta (fora do OneDrive) quando estiver em outro PC
   - Assim evita conflitos de sincronização

---

## 🔗 6. VERCEL SETUP (Deployment Automático)

### Conectar Vercel ao GitHub:

1. Acesse [vercel.com](https://vercel.com)
2. Clique "Sign up" e escolha "Continue with GitHub"
3. Autorize Vercel a acessar seu GitHub
4. Clique "New Project"
5. Selecione `universo-do-casal` da lista
6. Deixe as configurações padrão (Vite é auto-detectado)
7. Clique "Deploy"

**Pronto!** Sua URL será algo como: `https://universo-do-casal.vercel.app`

### Próximas atualizações são automáticas:
- Você faz um commit e dá `git push`
- Vercel detecta automaticamente
- Sua URL se atualiza sozinha ✅

---

## 🔐 7. SEGURANÇA PARA ACESSO RESTRITO

Para somente você e sua namorada acessarem:

### Opção 1: Proteger com senha na Vercel
1. Na Vercel, vá em "Settings" → "Deployment Protection"
2. Ative "Password Protection"
3. Compartilhe a senha com sua namorada

### Opção 2: Usar GitHub Private (Grátis)
1. Vá ao GitHub → seu repositório → "Settings"
2. Mude para "Private"
3. Adicione sua namorada como colaboradora
4. Vercel continua fazendo deploy automaticamente

---

## 📞 Resumo dos Comandos Mais Importantes

| Tarefa | Comando |
|--------|---------|
| Instalar dependências | `npm install` |
| Rodar localmente | `npm run dev` |
| Gerar produção | `npm run build` |
| Testar produção local | `npm run preview` |
| Enviar para GitHub | `git add .` → `git commit -m "msg"` → `git push` |

---

## ✨ Está tudo pronto!

Seu projeto está **100% preparado para deploy**. Basta seguir os passos acima.

Boa sorte! 🚀💕
