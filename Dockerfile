FROM node:20-alpine

WORKDIR /app

# Disable Corepack and install pnpm directly via NPM mirror
ENV COREPACK_ENABLE_AUTO_PIN=0
RUN npm config set registry https://mirror2.chabokan.net/npm/ && \
    npm install -g pnpm@9.15.9

COPY package.json pnpm-lock.yaml ./

RUN pnpm config set registry https://mirror2.chabokan.net/npm/ && \
    pnpm install --frozen-lockfile --production=false --ignore-scripts

COPY . .

# Execute Next.js build directly via local node_modules binary
RUN ./node_modules/.bin/next build --webpack

EXPOSE 3000
CMD ["./node_modules/.bin/next", "start"]
