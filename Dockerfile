FROM nginx:alpine
COPY index.html styles.css app.js medicines.js /usr/share/nginx/html/
EXPOSE 80
