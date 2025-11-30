# Guia de Deployment - MemoryVerse Website

Este guia explica como colocar o site MemoryVerse em produção na sua VPS usando Docker.

## Pré-requisitos na VPS

Certifique-se de que sua VPS tenha o Docker e Docker Compose instalados.

```bash
# Exemplo para Ubuntu
sudo apt update
sudo apt install docker.io docker-compose -y
sudo systemctl enable --now docker
```

## Passo 1: Transferir Arquivos

Você precisa copiar os arquivos do projeto para sua VPS. Você pode usar Git (recomendado) ou SFTP.

### Opção A: Usando Git (Recomendado)

1. Crie um repositório no GitHub/GitLab.
2. Envie o código localmente:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin <SEU_REPO_URL>
   git push -u origin main
   ```
3. Na VPS, clone o repositório:
   ```bash
   git clone <SEU_REPO_URL> memoryverse
   cd memoryverse
   ```

### Opção B: Usando SFTP (FileZilla ou Terminal)

Copie toda a pasta do projeto para a VPS, **exceto** `node_modules` e `.next`.

```bash
# Exemplo via terminal (scp)
scp -r ./memoryverse-website user@seu-ip-vps:/home/user/
```

## Passo 2: Rodar com Docker Compose

Dentro da pasta do projeto na VPS, execute:

```bash
# Construir e subir o container em segundo plano
sudo docker-compose up -d --build
```

O site estará rodando na porta **3000**.

## Passo 3: Configurar Proxy Reverso (Nginx) - Opcional mas Recomendado

Para acessar via domínio (ex: memoryverse.com) na porta 80/443:

1. Instale o Nginx: `sudo apt install nginx`
2. Crie uma configuração: `sudo nano /etc/nginx/sites-available/memoryverse`
3. Adicione:
   ```nginx
   server {
       listen 80;
       server_name seu-dominio.com;

       location / {
           proxy_pass http://localhost:3000;
           proxy_http_version 1.1;
           proxy_set_header Upgrade $http_upgrade;
           proxy_set_header Connection 'upgrade';
           proxy_set_header Host $host;
           proxy_cache_bypass $http_upgrade;
       }
   }
   ```
4. Ative:
   ```bash
   sudo ln -s /etc/nginx/sites-available/memoryverse /etc/nginx/sites-enabled/
   sudo nginx -t
   sudo systemctl restart nginx
   ```

## Opção Alternativa: Caddy (Mais Simples)

Se preferir usar Caddy em vez de Nginx para SSL automático:

1. Instale o Caddy na VPS.
2. Copie o arquivo `Caddyfile` para `/etc/caddy/Caddyfile` ou execute na pasta do projeto:
   ```bash
   caddy run
   ```
   
   Ou usando docker-compose (adicione ao seu docker-compose.yml):
   ```yaml
   caddy:
     image: caddy:alpine
     restart: unless-stopped
     ports:
       - "80:80"
       - "443:443"
     volumes:
       - ./Caddyfile:/etc/caddy/Caddyfile
       - caddy_data:/data
       - caddy_config:/config
   
   volumes:
     caddy_data:
     caddy_config:
   ```

## Comandos Úteis

- **Ver logs**: `sudo docker-compose logs -f`
- **Parar**: `sudo docker-compose down`
- **Atualizar**:
  ```bash
  git pull
  sudo docker-compose up -d --build
  ```
