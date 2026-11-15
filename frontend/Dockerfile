FROM node:22-alpine

WORKDIR /app

COPY package.json package-lock.json* ./
RUN if [ -f package-lock.json ]; then npm ci; else npm install; fi

COPY . .

EXPOSE 3000
ENV NEXT_TELEMETRY_DISABLED=1

# Le docker-compose de développement lance `npm run dev`.
CMD ["npm", "run", "dev"]
