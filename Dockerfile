FROM node:alpine

RUN mkdir app

WORKDIR /app


COPY . .

EXPOSE 3000

CMD ["node","app.js"]