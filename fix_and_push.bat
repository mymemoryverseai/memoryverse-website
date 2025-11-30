@echo off
cd /d "C:\Users\gilma\.gemini\antigravity\playground\radiant-orbit\memoryverse-website"

echo Configurando Git...
git config user.email "mymemoryverseai@gmail.com"
git config user.name "mymemoryverseai"

echo Adicionando arquivos...
git add .

echo Criando commit...
git commit -m "Initial commit: MemoryVerse Website"

echo Renomeando branch para main...
git branch -M main

echo Enviando para o GitHub...
echo.
echo === ATENCAO ===
echo Se pedir senha, digite sua senha ou Personal Access Token (PAT).
echo =================
echo.
git push -u origin main
pause
