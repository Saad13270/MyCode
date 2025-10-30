# TODO: If your app uses any runtime env vars, create a .env.production file and set them here (e.g., NEXT_PUBLIC_*)
# See README and docker-compose.yml for required secrets and env vars.

# ---- Base/Build Stage ----
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
COPY bun.lock* ./
COPY . .
RUN npm ci --prefer-offline && npm run build

# ---- Production Stage ----
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Uncomment if using custom env vars
# COPY .env.production .env.production
COPY --from=builder /app/public ./public
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package.json ./package.json

# Create appuser for safer security context
RUN adduser -D -u 10001 appuser && chown -R appuser:appuser /app
USER appuser

EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s CMD wget -q --spider http://localhost:3000 || exit 1
CMD ["npm", "start"]

# ---- Documentation ----
# Edit WORKDIR/COPY if your Next.js app is not in repo root.
# For static export (next export), use FROM nginx and copy ./out instead.
