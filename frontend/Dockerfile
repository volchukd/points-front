# FROM node:16.18.0-alpine3.15 AS prepare
# ENV TZ=Europe/Moscow
# WORKDIR /app

# RUN ln -snf /usr/share/zoneinfo/$TZ /etc/localtime \
#     && echo $TZ > /etc/timezone

# COPY package.json yarn.lock .eslintrc.js tsconfig.json ./

# RUN yarn install

# COPY public public/
# COPY src src/

# CMD ["npm", "run", "start"]
# EXPOSE 3000

# FROM prepare as build
# RUN yarn run build

# FROM nginx:1.18.0-alpine as static
# ENV TZ=Europe/Moscow
# RUN rm -rf /usr/share/nginx/html
# RUN rm /etc/nginx/conf.d/default.conf
# COPY --from=build /app/build /usr/share/nginx/html/
# COPY default.conf /etc/nginx/conf.d/default.conf
# EXPOSE 80

FROM node:16.18.0-alpine3.15 AS prepare
ENV TZ=Europe/Moscow

RUN mkdir -p /usr/app/

WORKDIR /usr/app

COPY ./ ./

RUN npm i
# RUN npm run build

EXPOSE 3000
CMD ["npm", "run", "dev"]
