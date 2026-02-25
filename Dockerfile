FROM node:20
WORKDIR /gitex
COPY index.html .
COPY server.js .
COPY style.css .
EXPOSE 5000
CMD ["node","server.js"]