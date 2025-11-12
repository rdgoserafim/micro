#!/bin/bash

# Script de deploy para build estático
# Este script faz o build da aplicação e copia para /var/www/html/micro

set -e  # Parar em caso de erro

echo "🚀 Iniciando processo de deploy..."

# 1. Fazer o build da aplicação
echo "📦 Criando build de produção..."
npm run build

# 2. Verificar se a pasta dist foi criada
if [ ! -d "dist" ]; then
  echo "❌ Erro: Pasta dist não foi criada!"
  exit 1
fi

echo "✅ Build criado com sucesso!"

# 3. Criar diretório de destino se não existir
echo "📁 Preparando diretório de destino..."
sudo mkdir -p /var/www/html/micro

# 4. Limpar conteúdo anterior (se existir)
echo "🧹 Limpando deploy anterior..."
sudo rm -rf /var/www/html/micro/*

# 5. Copiar arquivos do build
echo "📋 Copiando arquivos para /var/www/html/micro..."
sudo cp -r dist/* /var/www/html/micro/

# 6. Ajustar permissões
echo "🔐 Ajustando permissões..."
sudo chown -R www-data:www-data /var/www/html/micro
sudo chmod -R 755 /var/www/html/micro

echo "✅ Deploy concluído com sucesso!"
echo "📍 Aplicação disponível em: http://localhost/micro"
