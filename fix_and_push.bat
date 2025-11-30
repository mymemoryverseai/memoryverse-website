@echo off
cd /d "C:\Users\gilma\.gemini\antigravity\playground\radiant-orbit\memoryverse-website"

echo Configurando Git...
git config user.email "mymemoryverseai@gmail.com"
git config user.name "mymemoryverseai"

echo Verificando arquivos...
git add .
git commit -m "Initial commit: MemoryVerse Website"

echo Configurando Repositorio Remoto...
git remote remove origin
git remote add origin https://github.com/mymemoryverseai/memoryverse-website.git
git branch -M main

echo.
echo === CONFIRMACAO ===
echo O repositorio configurado e: https://github.com/mymemoryverseai/memoryverse-website.git
echo Certifique-se que este repositorio existe na sua conta GitHub.
echo.
echo Enviando para o GitHub...
echo Se pedir senha, use seu Personal Access Token (PAT).
echo.
git push -u origin main
pause
