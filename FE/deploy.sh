#!/bin/bash

# Stop and remove all running containers
echo "Stopping and removing containers..."
docker-compose down

# Remove all unused Docker images
echo "Removing unused Docker images..."
docker rmi $(docker images -q) -f

# Build and start the containers in detached mode
echo "Building and starting containers..."
docker-compose up -d
