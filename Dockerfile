# Vládní zmocněnec – static site (promo web + game pages under /hra/)
# Build: docker build -t vladni-zmocnenec .
# Run:   docker run --rm -p 8080:80 vladni-zmocnenec

# ---------- build ----------
FROM node:24-alpine AS build
RUN npm install -g pnpm@11.23.0

# vite.config.js reads the game pages from ../game, so keep the repo layout
WORKDIR /app/promo
COPY promo/package.json promo/pnpm-lock.yaml promo/pnpm-workspace.yaml ./
RUN pnpm install --frozen-lockfile

COPY promo/ ./
COPY game/ /app/game/
RUN pnpm build

# ---------- serve ----------
FROM nginx:1.27-alpine
COPY deploy/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/promo/dist /usr/share/nginx/html

EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
