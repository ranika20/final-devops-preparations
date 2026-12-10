# 1
FROM node:22-alpine

# 2
WORKDIR /app

# 3
COPY package*.json ./

# 4
RUN npm ci --omit=dev

# 5
COPY . .

# 6
USER node

# 7
EXPOSE 3000

# 8
CMD ["node", "backend/app.js"]
