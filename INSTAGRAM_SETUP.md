# Configurando a Instagram Graph API

## Pré-requisitos
- Conta Instagram **Business** ou **Criador de Conteúdo**
- Conta no Facebook vinculada ao Instagram
- Uma **Página do Facebook** vinculada à conta Instagram

## Passo a passo

### 1. Criar o App no Meta for Developers
1. Acesse [developers.facebook.com/apps](https://developers.facebook.com/apps)
2. Clique em **"Criar app"**
3. Tipo: **"Business"**
4. Dê um nome ao app (ex: `content-hub-nucleotcm`)

### 2. Configurar o Facebook Login
1. No painel do app, clique em **"Adicionar produto"** → **"Facebook Login"**
2. Em **Configurações → Facebook Login → Configurações**
3. Adicione em **"URIs de redirecionamento OAuth válidas"**:
   - Desenvolvimento: `http://localhost:3001/api/auth/instagram/callback`
   - Produção: `https://seu-dominio.vercel.app/api/auth/instagram/callback`

### 3. Obter credenciais
1. Vá em **Configurações → Básico**
2. Copie o **ID do Aplicativo** e o **Chave Secreta do Aplicativo**

### 4. Configurar variáveis de ambiente
Crie o arquivo `.env.local` na raiz do projeto:
```env
INSTAGRAM_APP_ID=seu_app_id
INSTAGRAM_APP_SECRET=sua_app_secret
NEXT_PUBLIC_APP_URL=http://localhost:3001
```

### 5. Permissões necessárias
Na seção **"Permissões e recursos"** do app, adicione:
- `instagram_basic` — perfil e posts
- `instagram_manage_insights` — métricas e analytics
- `pages_read_engagement` — dados da Página vinculada
- `pages_show_list` — listar Páginas gerenciadas

> **Em desenvolvimento**, você pode testar com usuários de teste sem passar pela revisão da Meta.  
> **Em produção**, submeta o app para revisão antes de usar com outros usuários.

### 6. Conectar
Com o `.env.local` configurado e o servidor rodando, acesse:
- `http://localhost:3001/configuracoes`
- Clique em **"Conectar com Instagram"**

## Dados disponíveis após conexão

| Dado | API | Disponível |
|------|-----|-----------|
| Perfil (nome, bio, seguidores) | Graph API | ✅ |
| Posts (caption, tipo, data) | Graph API | ✅ |
| Curtidas e comentários | Graph API | ✅ |
| Impressões e alcance | Graph API Insights | ✅ Business |
| Stories insights | Graph API | ✅ Business |
| Crescimento de seguidores | Graph API Insights | ✅ Business |

## Troubleshooting
- **"INSTAGRAM_APP_ID não configurado"** → Criar o `.env.local` com as variáveis
- **"access_denied"** → Usuário cancelou o login ou permissões não aceitas
- **"token_exchange_failed"** → App Secret incorreto ou redirect_uri não cadastrada no app
- **Nenhuma conta Instagram encontrada** → O perfil Instagram não está vinculado a uma Página do Facebook
