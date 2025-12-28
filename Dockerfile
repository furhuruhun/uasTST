# Gunakan Node.js versi ringan (Alpine Linux)
FROM node:18-alpine

# Buat folder kerja di dalam container
WORKDIR /app

# Copy package.json dulu biar caching efisien
COPY package.json .

# Install dependencies
RUN npm install

# Copy sisa kode (index.js)
COPY . .

# Expose port internal aplikasi (3000)
EXPOSE 3000

# Jalankan aplikasi
CMD ["node", "index.js"]