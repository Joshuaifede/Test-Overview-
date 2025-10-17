#!/bin/bash

# Frontend Deployment Script

echo "Deploying React Frontend..."

# Pull latest changes
git pull origin main

# Install dependencies
npm install

# Build for production
npm run build

echo "Frontend deployment completed!"