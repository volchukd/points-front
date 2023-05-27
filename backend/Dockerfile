FROM node:16-slim AS build

RUN apt-get update
RUN apt-get install -y openssl

ENV TZ=Europe/Moscow
ENV DATABASE=mayak
ENV USERNAME=mak
ENV DATABASE_URL="postgresql://mak:123qwe@backend-postgres:5432/mayak?schema=public"
WORKDIR /app
COPY package.json package-lock.json  ./

COPY prisma /prisma/



COPY tsconfig.json tsconfig.build.json .eslintrc.js ./
COPY src src/

RUN npm install

RUN npx prisma generate --schema=/prisma/schema.prisma

RUN npm run build

CMD exec npm run start:dev

EXPOSE 3000

FROM build as release

RUN npm install --production
RUN addgroup -S png && \
    adduser -S -h /app -G png png
RUN mkdir -p /app/.npm /app/avatars /app/.cache/npm && \
     chown png:png /app/.npm /app/.cache/npm /app/avatars

USER png
CMD exec node dist/main
EXPOSE 3000
