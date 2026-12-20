# Assignment 4: MySQL

## About this assignment

Database design and a REST API for a small retail store. It covers an ERD, a relational schema mapping, and an Express API over products, suppliers, and sales, including reports and user permissions.

## Course

Part of the **Route Academy Node JS BootCamp**.

## What I'm practicing

- ERD design and mapping to a relational schema
- SQL: tables and keys, CRUD, schema changes, joins, aggregates, and permissions
- Using MySQL from Node.js with a connection pool

## Tech stack

- Node.js and Express
- `mysql2/promise`
- MySQL (MariaDB through XAMPP)

## Getting started

1. Start **MySQL** in the XAMPP Control Panel (MariaDB on port 3306, user `root`, no password).
2. Install the packages: `npm install`
3. Create the database and tables: `node src/init-db.js` (press `Ctrl+C` when it prints `retail_store db is ready.`)
4. Start the server on port 3000: `npm run start:dev`

## API overview

- Suppliers: `POST /suppliers`, `GET /suppliers`, `PUT /suppliers/:id`, `DELETE /suppliers/:id`
- Seed data: `POST /seed`
- Products: `PATCH /products/:productName/:productPrice`, `DELETE /products/:productName`
- Schema changes: `POST` and `DELETE /schema/products/category`, `PATCH /schema/suppliers/contact-number`, `PATCH /schema/products/product-name`
- Permissions: run `src/permissions.sql` to create the `store_manager` user, grant, revoke and grant again (Q14 to Q16)
- Reports: `GET /reports/total-sold`, `/reports/highest-stock`, `/reports/suppliers-f`, `/reports/never-sold`, `/reports/sales`
