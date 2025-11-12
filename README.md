# Cronômetro de Tempo

Aplicação Vue.js minimalista para controle de períodos de tempo.

## Funcionalidades

- Cronômetro com precisão de centésimos de segundo
- Registro de períodos de tempo
- Agrupamento automático por dia
- Persistência em localStorage
- Limpeza de registros individual ou total
- Design minimalista com TailwindCSS

## Desenvolvimento

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## Deploy

Para fazer deploy do build estático em `/var/www/html/micro`:

```bash
# Executar script de deploy
npm run deploy

# Ou executar diretamente
./deploy.sh
```

O script irá:
1. Criar o build de produção
2. Criar a pasta `/var/www/html/micro` (se não existir)
3. Copiar os arquivos estáticos
4. Ajustar permissões para o usuário `www-data`

**Requisitos:**
- Permissões sudo
- Servidor web (Apache/Nginx) configurado para servir `/var/www/html`

Após o deploy, acesse: `http://localhost/micro`

## Tecnologias

- Vue 3 (Composition API + script setup)
- Vite
- TailwindCSS
- LocalStorage API
