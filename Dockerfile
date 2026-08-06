FROM node:20-alpine

WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"
ENV COREPACK_ENABLE_AUTO_PIN=0

RUN npm config set registry https://mirror2.chabokan.net/npm/ && \
    npm install -g pnpm@9.15.9

COPY package.json pnpm-lock.yaml ./

RUN pnpm config set registry https://mirror2.chabokan.net/npm/ && \
    pnpm install --frozen-lockfile --production=false --ignore-scripts

COPY . .

RUN ./node_modules/.bin/next build --webpack

EXPOSE 3000
CMD ["./node_modules/.bin/next", "start", "-H", "0.0.0.0", "-p", "3000"]
