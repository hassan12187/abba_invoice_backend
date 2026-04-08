# API Documentation

Base URL: http://localhost:5000/api

## Auth
POST /auth/register
POST /auth/login

## Customers
GET /customers
POST /customers
GET /customers/:id
PUT /customers/:id
DELETE /customers/:id

## Products
GET /products
POST /products
GET /products/:id
PUT /products/:id
DELETE /products/:id

## Invoices
GET /invoices
POST /invoices
GET /invoices/:id
PUT /invoices/:id
DELETE /invoices/:id
GET /invoices/:id/pdf
GET /invoices/:id/htmlpdf

## Reports
GET /reports/summary
GET /reports/monthly-revenue
