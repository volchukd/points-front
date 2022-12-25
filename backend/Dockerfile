FROM node:16.18.0-alpine3.15 AS build

ENV TZ=Europe/Moscow
ENV TYPEORM_DATABASE=mayak
ENV TYPEORM_USERNAME=mak
ENV TYPEORM_CONNECTION=postgres
ENV TYPEORM_MIGRATIONS=./src/migrations/*.js
ENV TYPEORM_ENTITIES=./dist/**/*.entity.js
ENV TYPEORM_MIGRATIONS_DIR=./src/migrations
ENV DATABASE_URL="postgresql://mak:123qwe@${DB_HOST}/mayak?schema=public"
WORKDIR /app
COPY package.json yarn.lock ./



COPY tsconfig.json tsconfig.build.json .eslintrc.js ./
COPY src src/

RUN yarn install

RUN yarn run build

CMD yarn run migrate && exec yarn run start:dev

EXPOSE 3000

FROM build as release

RUN yarn install --production
RUN addgroup -S png && \
    adduser -S -h /app -G png png
RUN mkdir -p /app/.yarn /app/avatars /app/.cache/yarn && \
     chown png:png /app/.yarn /app/.cache/yarn /app/avatars

USER png
CMD yarn run migrate && exec node dist/main
EXPOSE 3000
