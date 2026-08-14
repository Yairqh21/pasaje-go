<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="200" alt="Nest Logo" /></a>
</p>

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Installation

```bash
$ yarn install
```

## Running the app

```bash
# development
$ yarn run start

# watch mode
$ yarn run start:dev

# production mode
$ yarn run start:prod
```

## Test

```bash
# unit tests
$ yarn run test

# e2e tests
$ yarn run test:e2e

# test coverage
$ yarn run test:cov
```

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://kamilmysliwiec.com)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## Tu API podría permitir a los usuarios:

Buscar rutas disponibles entre ciudades.

Ver horarios y precios.

Reservar y comprar boletos.

Ver historial de compras.

Administrar usuarios y roles (cliente, administrador, operador).

## 🛠️ Tecnologías recomendadas
NestJS: Framework backend robusto basado en Node.js..

TypeORM o Prisma: Para manejar la base de datos relacional (PostgreSQL).

MongoDB: Si prefieres una base de datos NoSQL.

JWT + Passport: Para autenticación segura.

Swagger (OpenAPI): Para documentar tu API.

Docker: Para contenerizar tu app y facilitar el despliegue.

Railway o Render: Para desplegar tu backend gratis.

## 🧩 Estructura de la API
```
/api
├── auth
│   ├── login
│   └── register
├── buses
│   ├── GET /buses
│   └── POST /buses
├── rutas
│   ├── GET /rutas?origen=Lima&destino=Arequipa
│   └── POST /rutas
├── boletos
│   ├── POST /boletos (compra)
│   └── GET /boletos/:id
├── usuarios
│   ├── GET /usuarios/:id
│   └── PUT /usuarios/:id
```

//busqueda de boletos por:
- origen destino
- fecha y hora
- turno