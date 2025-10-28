# frontend/Dockerfile

# Use Node.js 20 Alpine as base image for smaller size
FROM node:20-alpine

# Set the working directory in the container
WORKDIR /app

# Copy package.json and yarn.lock (for caching dependencies)
COPY package.json yarn.lock ./

# Install dependencies
RUN yarn install

# Copy all the source files into the container
COPY . .

# Build the React app
RUN yarn build

# Install a simple static server to serve the build folder
RUN yarn global add serve

# Expose port 3000 for the app to run on
EXPOSE 3000

# Serve the build folder using serve
CMD ["serve", "-s", "build", "-l", "3000"]
