@echo off
cd /d "C:\Users\gilma\.gemini\antigravity\playground\radiant-orbit\memoryverse-website"

echo === DIAGNOSTICO ===
echo Verificando configuracao atual...
git remote -v

echo.
echo === CORRIGINDO ===
echo 1. Configurando usuario...
git config user.email "mymemoryverseai@gmail.com"
git config user.name "mymemoryverseai"

echo 2. Garantindo que o repositorio remoto esta configurado...
git remote remove origin
git remote add origin https://github.com/mymemoryverseai/memoryverse-website.git

echo 3. Verificando se ha arquivos para commitar...
git add .
git commit -m "Commit de correcao"

echo 4. Renomeando branch...
git branch -M main

echo.
echo === ENVIANDO ===
echo Tentando enviar para: https://github.com/mymemoryverseai/memoryverse-website.git
echo.
echo IMPORTANTE:
echo - Se pedir senha, use seu TOKEN (PAT), nao a senha do email.
echo - Se a janela fechar rapido, houve erro.
echo.
git push -u origin main
echo.
echo Se apareceu "Success" ou "master -> main", deu certo!
pause
