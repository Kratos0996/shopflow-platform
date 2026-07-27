# 🏪 ShopFlow Platform

[![CI](https://github.com/Kratos0996/shopflow-platform/actions/workflows/ci.yml/badge.svg)](https://github.com/Kratos0996/shopflow-platform/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

Plataforma de e-commerce con **Arquitectura Hexagonal** (Ports & Adapters) y **Microservicios** orquestados con mensajería asíncrona.

## 🧱 Arquitectura

```
                   ┌─────────────┐
                   │   Cliente   │
                   └──────┬──────┘
                      HTTP/gRPC
                          |
                          ▼
    ┌─────────────────────────────────┐
    │     API Gateway (Kong/NGINX)    │
    └────┬────────┬────────┬──────────┘
         │        │        │
    ┌────▼───┐ ┌──▼────┐ ┌ ▼────────┐
    │Catalog │ │ Order │ │Payment   │
    │Service │ │Service│ │Service   │
    └───┬────┘ └──┬────┘ └────┬─── ─┘
        │         │           │
        │    ┌────▼────┐      │
        │    │RabbitMQ │      │
        │    └─────────┘      │
        │         │           │
        ▼         ▼           ▼
   ┌────────┐ ┌────────┐ ┌────────┐
   │Postgres│ │Postgres│ │Postgres│
   └────────┘ └────────┘ └────────┘
```

## 🚀 Tecnologías

| Capa          | Tecnología                          |
|---------------|-------------------------------------|
| Lenguaje      | TypeScript 5.x                      |
| Framework     | NestJS 10                           |
| ORM           | Prisma                              |
| Base de Datos | PostgreSQL 16                       |
| Mensajería    | RabbitMQ                            |
| Cache         | Redis 7                             |
| Contenedores  | Docker + Docker Compose             |
| Orquestación  | Kubernetes (Minikube / EKS)         |
| CI/CD         | GitHub Actions                      |
| Monitoreo     | OpenTelemetry + Grafana + Prometheus|

## 📦 Servicios

| Servicio            | Puerto | Descripción                     |
|---------------------|--------|---------------------------------|
| catalog-service     | 3001   | Catálogo de productos (CRUD)    |
| order-service       | 3002   | Gestión de pedidos (Saga)       |
| payment-service     | 3003   | Procesamiento de pagos          |
| notification-service| 3004   | Notificaciones (email/SMS)      |

## 🛠️ Requisitos

- Node.js 20+
- Docker + Docker Compose
- PNPM (opcional, para monorepo)

## ⚡ Inicio rápido

```bash
# 1. Clonar
git clone https://github.com/tuuser/shopflow-platform.git
cd shopflow-platform

# 2. Variables de entorno
cp services/catalog-service/.env.example services/catalog-service/.env

# 3. Iniciar infraestructura
docker compose up -d

# 4. Instalar dependencias
cd services/catalog-service
npm install

# 5. Migrar BD
npx prisma migrate dev

# 6. Iniciar servicio
npm run start:dev
```

## 🧪 Tests

```bash
# Unitarios
npm run test

# Integración
npm run test:integration

# E2E
npm run test:e2e

# Coverage
npm run test:cov
```

## 📐 Principios de Diseño

- **Single Responsibility** — Cada servicio tiene una única responsabilidad
- **Dependency Inversion** — El dominio no depende de infraestructura
- **Open/Closed** — Abierto a extensión, cerrado a modificación
- **Event-Driven** — Comunicación asíncrona entre servicios
- **CQRS** — Separación de lecturas y escrituras

## 📬 Ejemplo de Flujo: Crear Producto

```
POST /api/products
  → Controller recibe DTO
  → Validate input (pipes)
  → CreateProductUseCase.execute(dto)
    → Domain Service: ProductService.create()
    → Port Out: productRepository.save(product)
    → Port Out: eventPublisher.publish(event)
  → Returna ProductResponse
  → RabbitMQ publica 'product.created'
    → OrderService escucha y actualiza inventario
```

## 📄 Licencia

MIT © Kevin Alarcón Muñoz (https://github.com/Kratos0996)
