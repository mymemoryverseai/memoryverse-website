# Guia de Deployment no Easypanel

Este guia explica como subir o projeto MemoryVerse no seu Easypanel.

## Opção 1: Via Repositório Git (Recomendado)

Esta é a forma mais fácil e integrada.

1. **Push do Código**: Certifique-se de que seu código está no GitHub/GitLab.
2. **Acesse o Easypanel**: Abra seu painel (ex: `http://85.209.92.127:3000`).
3. **Criar Projeto**: Crie um novo projeto (ex: `memoryverse`).
4. **Adicionar Serviço**: Clique em "+ Service" e escolha **App**.
5. **Fonte (Source)**: Selecione **Git**.
   - Cole a URL do seu repositório (ex: `https://github.com/seu-usuario/memoryverse-website`).
   - Se for privado, configure o Token.
6. **Build**:
   - O Easypanel deve detectar automaticamente o `Dockerfile`.
   - Em "Build Method", mantenha `Dockerfile`.
   - Em "Docker Image", deixe em branco (ele vai construir).
7. **Environment**:
   - Vá na aba "Environment".
   - Adicione `NODE_ENV=production`.
8. **Porta**:
   - Vá na aba "Domains" ou "Network".
   - Certifique-se de que a **Container Port** está definida como `3000`.
   - Se quiser acessar pelo IP:3000 direto, você pode precisar expor a porta nas configurações avançadas do Docker ou usar a URL gerada pelo Easypanel (ex: `memoryverse.85.209.92.127.nip.io` se configurado).

## Opção 2: Via Docker Compose (O que você pediu)

Se você quer usar especificamente a funcionalidade de Docker Compose do Easypanel.

1. **Acesse o Easypanel**.
2. **Criar Projeto**: Entre no projeto `memoryverse`.
3. **Adicionar Serviço**: Escolha **Docker Compose** (às vezes chamado de "Compose" ou via botão avançado).
4. **Configuração**:
   Cole o conteúdo abaixo. **Atenção**: O Easypanel precisa ter acesso à imagem ou construir ela. Como o Compose do Easypanel muitas vezes espera uma imagem pronta (do Docker Hub), a Opção 1 é melhor para build local.
   
   Se você realmente quer usar Compose e buildar no servidor, você precisará conectar o Git de qualquer forma ou usar uma imagem pré-buildada.

   **Recomendação para Compose no Easypanel**:
   
   ```yaml
   services:
     memoryverse-web:
       build:
         context: .
         dockerfile: Dockerfile
       restart: always
       ports:
         - "3000:3000"
       environment:
         - NODE_ENV=production
   ```
   
   *Nota: Para que o `build: .` funcione, o Easypanel precisa saber onde está o código. Por isso a Opção 1 (App via Git) é a "maneira Easypanel" de fazer isso.*

## Resumo para seu IP (85.209.92.127)

Para que o site fique acessível em `http://85.209.92.127:3000`:

1. Use a **Opção 1 (App via Git)**.
2. Nas configurações do serviço no Easypanel:
   - **Ports**: Exponha a porta `3000` do container para a porta `3000` do host.
   - Isso geralmente é feito na aba "Network" ou "Advanced" -> "Port Mappings": `3000:3000`.

Se não conseguir mapear a porta 3000 diretamente (pois o Easypanel pode reservar para ele mesmo ou para o proxy), considere usar um domínio (ex: `app.seu-dominio.com`) que o Easypanel gerencia automaticamente na porta 80/443.
