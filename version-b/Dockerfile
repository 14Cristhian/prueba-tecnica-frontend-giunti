# Imagen de producción para la Versión B (Laravel).
# Portable: sirve en Railway, Render, Fly.io, etc. ("Deploy from Dockerfile").

# --- Etapa 1: compilar assets con Gulp (Stylus + jQuery) ---
FROM node:22-alpine AS assets
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm install
COPY gulpfile.js ./
COPY resources ./resources
RUN npm run build

# --- Etapa 2: aplicación PHP ---
FROM php:8.4-cli-alpine
RUN apk add --no-cache git unzip libzip-dev \
    && docker-php-ext-install zip
COPY --from=composer:2 /usr/bin/composer /usr/bin/composer

WORKDIR /app

# Dependencias PHP (sin dev, sin scripts porque aún no hay .env).
COPY composer.json composer.lock ./
RUN composer install --no-dev --no-interaction --prefer-dist --no-scripts

# Código de la app + assets compilados en la etapa anterior.
COPY . .
COPY --from=assets /app/public/css ./public/css
COPY --from=assets /app/public/js ./public/js

RUN composer dump-autoload --optimize \
    && mkdir -p storage/framework/sessions storage/framework/views \
               storage/framework/cache/data storage/logs bootstrap/cache \
    && chmod -R 777 storage bootstrap/cache

# La landing no usa base de datos: sesión y caché en archivo (no SQLite),
# logs a stderr para verlos en la plataforma.
ENV APP_ENV=production \
    APP_DEBUG=false \
    SESSION_DRIVER=file \
    CACHE_STORE=file \
    QUEUE_CONNECTION=sync \
    LOG_CHANNEL=stderr

EXPOSE 8000

# El APP_KEY se inyecta como variable de entorno en la plataforma.
# $PORT lo define la plataforma (Railway/Render); por defecto 8000.
CMD ["sh", "-c", "php artisan serve --host 0.0.0.0 --port ${PORT:-8000}"]
