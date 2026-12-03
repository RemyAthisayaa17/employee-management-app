
# Stage 1: Build Angular application
FROM node:24-alpine AS build

WORKDIR /app

# Copy dependency manifests
COPY package*.json ./

# Install dependencies
RUN npm ci

# Copy application source
COPY . .

# Build Angular for Docker hosting
RUN npm run build -- --base-href=/

# Stage 2: Serve using Nginx
FROM nginx:alpine

# Copy Angular build output into Nginx
COPY --from=build /app/dist/employee-management-app/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
