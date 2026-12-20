FROM oven/bun:alpine

RUN apk add --no-cache caddy mailcap wget

WORKDIR /home/bun/app

COPY package.json ./
RUN bun install && rm -rf ~/.bun/install/cache
COPY . ./

ENV NODE_ENV=production
RUN bun jeasx build

HEALTHCHECK --interval=30s --timeout=5s CMD wget -qO- "http://localhost:${PORT:-3000}/health" > /dev/null || exit 1

# Export static site with wget
RUN bun jeasx start & \
    while ! nc -z localhost 3000; do sleep 0.5; done && \
    wget --mirror --page-requisites --no-host-directories --directory-prefix=www http://localhost:3000 http://localhost:3000/404 && \ 
    cp -a public/* www && \
    bunx pagefind --site www --glob "**/*"

USER bun

# Run Caddy server
COPY Caddyfile .
CMD ["caddy","run","--config","Caddyfile"]