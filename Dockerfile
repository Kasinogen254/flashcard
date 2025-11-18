# Use the official Node 20 image as build stage
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json package-lock.json* ./
COPY pnpm-lock.yaml* ./
RUN npm ci --silent
COPY . .
RUN npm run build

# Production image
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
# Copy only what's needed to run the standalone build
COPY --from=builder /app/.next/standalone .
COPY --from=builder /app/.next/static ./public/.next/static
COPY --from=builder /app/public ./public
EXPOSE 3000
CMD ["node", "server.js"]
