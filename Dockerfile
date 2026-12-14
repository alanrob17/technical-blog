# Stage 1: Build static site with Astro
FROM node:24-alpine AS build

WORKDIR /app

# Install dependencies first for Docker layer caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy source and build static HTML/CSS to dist/
COPY . .
RUN npm run build

# Stage 2: Serve static site with NGINX
FROM nginx:alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80/tcp
