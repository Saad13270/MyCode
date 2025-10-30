This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
<<<<<<< HEAD

## Dockerized Deployment with GitHub Actions: Quick Start

### 1. Add Required GitHub Secrets
- Go to **Repository Settings > Secrets and variables > Actions**.
- Create the following secrets (required):
    - `GHCR_TOKEN` (Personal Access Token for GitHub Container Registry)
    - *OR* `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` (for Docker Hub)
    - For remote deploy via SSH (to VPS):
        - `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, `DEPLOY_PATH`
- **Security warning**: Never commit secrets or plaintext credentials to your repo. Limit privileges of any token or key used.

### 2. Trigger the Workflow
- On every push to `main` *or* manually via **Actions > Deploy Next.js App (Docker) > Run workflow**
- Workflow will: build Docker image, push to registry, (optionally) deploy over SSH using docker-compose.
- Logs show build steps, errors, and deployment URLs/status.

### 3. SSH & Docker Compose Manual Deploy/Rollback
- SSH into your VPS using your user/key:
  ```bash
  ssh $SSH_USER@$SSH_HOST
  cd $DEPLOY_PATH
  docker-compose pull
  docker-compose up -d --remove-orphans
  # To rollback, run:
  docker-compose ps
  docker-compose logs web # inspect logs
  # Optionally: docker-compose up <service>: rollback by retagging or using compose file version pins
  ```

### 4. Files Reference and Further Reading
- See `.github/workflows/deploy.yml` -- each step is commented for customizations and debugging.
- See `docker-compose.yml` & `docker-compose.override.yml` for environment config and adding further services (db, nginx, etc).
- For local dev: use `docker compose -f docker-compose.yml -f docker-compose.override.yml up --build`.

#### More info:
- [Docker Compose docs](https://docs.docker.com/compose/)
- [GitHub Actions secrets](https://docs.github.com/en/actions/security-guides/encrypted-secrets)

---
**Troubleshooting**
- If deployment fails, check GitHub Actions run log for missing secret or login error.
- If on VPS, verify compose and Docker are installed: `docker --version`, `docker-compose --version`
- Docker image/tag issues: try removing `:latest` tags or use full SHA tag only.
- See TODO comments in Dockerfile and compose for environment variable setup if your app requires any at runtime.
---
=======
>>>>>>> 13d54a18e11e2c8115cd0eedf25e53bba3c6f7ab
