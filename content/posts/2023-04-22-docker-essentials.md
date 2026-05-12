---
title: 'Docker Essentials for Developers'
date: 2023-04-22
tags:
  - Docker
  - DevOps
  - Backend
---

Docker has become essential for modern development workflows. Let's cover the fundamentals.

## What is Docker?

Docker packages your application with all its dependencies into a standardized unit called a container.

## Basic Commands

```bash
# Build an image
docker build -t my-app .

# Run a container
docker run -p 3000:3000 my-app

# List running containers
docker ps

# Stop a container
docker stop container_id
```

## Dockerfile Example

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

## Docker Compose

Manage multi-container applications:

```yaml
version: '3.8'
services:
  app:
    build: .
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
  database:
    image: postgres:14
    volumes:
      - db-data:/var/lib/postgresql/data
volumes:
  db-data:
```

Docker simplifies deployment and ensures consistency across environments!
