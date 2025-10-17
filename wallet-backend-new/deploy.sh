#!/bin/bash

# Backend Deployment Script

echo "Deploying Laravel Backend..."

# Pull latest changes
git pull origin main

# Install dependencies
composer install --no-dev --optimize-autoloader

# Set up environment
cp .env.production .env
php artisan key:generate

# Clear caches
php artisan config:clear
php artisan cache:clear
php artisan route:clear
php artisan view:clear

# Run migrations
php artisan migrate --force

# Optimize
php artisan optimize

# Set permissions
chmod -R 775 storage bootstrap/cache

echo "Backend deployment completed!"