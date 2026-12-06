# Site statique. NON DÉPLOYÉ — le déploiement Coolify est délégué par Matt (voir docs/BLOCAGES.md).
FROM node:22-alpine AS build
WORKDIR /app
COPY . .
RUN npm run check

FROM nginx:1.27-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
