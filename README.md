# Inventory MySQL

API de inventario multi-bodega para retail y distribución. Express + MySQL sin ORM — queries explícitas porque el cliente quería optimizar índices con su DBA.

## Endpoints

- `GET /warehouses` — listado de bodegas
- `GET /stock?sku=` — disponible por SKU
- `POST /movements` — entrada/salida con transacción SQL

## Stack

Node.js · Express · MySQL 8

## Correr

```bash
docker compose up -d
npm install
npm run dev
```

Schema en `db/schema.sql`.

## Industria

Retail / distribución. USP: movimientos atómicos y constraint de stock negativo a nivel DB — evita overselling en promociones.

---

Nestor Barrios
