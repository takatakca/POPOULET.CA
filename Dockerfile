# Po Poulet (popoulet.ca) — production image for Coolify ("Dockerfile" build pack, port 3000).
# Same chain as .github/workflows/verify-branch.yml: Bun install + Nitro node_server build, then plain Node 22.
# Secrets (DATABASE_URL, Clover keys, SMTP…) are runtime variables set in Coolify, never baked into the image.

FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile
COPY . .
# Coolify passes the deployed revision; /healthz then reports it (see vite.config.ts and src/routes/healthz.ts).
ARG SOURCE_COMMIT
ENV SOURCE_COMMIT=${SOURCE_COMMIT} NITRO_PRESET=node_server
RUN bun run build

FROM node:22-slim AS run
WORKDIR /app
ENV NODE_ENV=production NITRO_HOST=0.0.0.0 NITRO_PORT=3000 PORT=3000
COPY --from=build --chown=node:node /app/.output ./.output
USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:3000/healthz').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"
CMD ["node", ".output/server/index.mjs"]
