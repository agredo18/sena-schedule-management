FROM node:18-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build --configuration=production

FROM nginx:alpine
# Copy compiled angular app from the dist/sena-frontend/browser to nginx html folder
# Angular 17+ standalone builds to dist/project-name/browser
COPY --from=builder /app/dist/sena-frontend/browser /usr/share/nginx/html
# Create standard NGINX configuration to support Angular routing
RUN echo 'server { \
    listen 80; \
    location / { \
        root /usr/share/nginx/html; \
        index index.html index.htm; \
        try_files $uri $uri/ /index.html; \
    } \
}' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
