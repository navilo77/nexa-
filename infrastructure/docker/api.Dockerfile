# API (FastAPI) Dockerfile
FROM python:3.11-slim AS base
WORKDIR /app

# Install uv
RUN pip install uv

# Dependencies
FROM base AS deps
COPY requirements.txt .
RUN uv pip install --system -r requirements.txt

# Production
FROM base AS runner
WORKDIR /app
COPY --from=deps /usr/local/lib/python3.11/site-packages /usr/local/lib/python3.11/site-packages
COPY . .

EXPOSE 8000
ENV ENVIRONMENT=production
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]