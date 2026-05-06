# --- BƯỚC 1: Cài đặt thư viện (Sử dụng Cache tối đa) ---
FROM node:18-alpine AS deps
WORKDIR /app

COPY package*.json ./

RUN npm install

# --- BƯỚC 2: Chạy ứng dụng ---
FROM node:18-alpine AS runner
WORKDIR /app


COPY --from=deps /app/node_modules ./node_modules
# Copy toàn bộ code còn lại
COPY . .

EXPOSE 5000

CMD ["npm", "run", "dev"]