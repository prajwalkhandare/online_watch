
# Stage 1: Build frontend
FROM node:18 AS build
WORKDIR /app/frontend
COPY frontend/package.json frontend/vite.config.js ./
COPY frontend/src ./src
COPY frontend/index.html ./
RUN npm install
RUN npm run build

# Stage 2: Setup Python backend
FROM python:3.10-slim
WORKDIR /app
COPY backend ./backend
COPY --from=build /app/frontend/dist ./frontend/dist
RUN pip install -r backend/requirements.txt
EXPOSE 5000
CMD ["gunicorn", "-b", "0.0.0.0:5000", "backend.app:app"]
