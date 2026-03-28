# Amazon Clone — E-Commerce Platform

A full-stack Amazon-inspired e-commerce application built with a **Vite + React 18** frontend and a **Node.js + Express** backend backed by **PostgreSQL**.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, React Router v6, Axios, CSS Modules |
| Backend | Node.js (ESM), Express 4, node-postgres (`pg`) |
| Database | PostgreSQL 15+ |
| Money | Integer paise (1 INR = 100 paise) |

---

## Project Structure

```
amazon_clone/
├── client/            # Vite + React 18 SPA
│   ├── src/
│   │   ├── components/   # Navbar, ProductCard, CartItem, StarRating, ImageCarousel, SearchBar
│   │   ├── pages/        # HomePage, ProductDetailPage, CartPage, CheckoutPage, OrderConfirmationPage
│   │   ├── context/      # CartContext.jsx
│   │   ├── hooks/        # useCart.js, useProducts.js
│   │   ├── services/     # api.js  (all Axios calls)
│   │   └── utils/        # formatCurrency.js
│   └── package.json
├── server/            # Node.js + Express API
│   ├── src/
│   │   ├── config/       # db.js  (pg Pool)
│   │   ├── controllers/  # productController, cartController, orderController
│   │   ├── routes/       # products.js, cart.js, orders.js
│   │   ├── middleware/   # errorHandler.js, validate.js
│   │   └── db/           # schema.sql, seed.js
│   └── package.json
├── .env.example
└── README.md
```

---

## Local Setup

### Prerequisites
- Node.js 18+
- PostgreSQL 15+

### 1. Clone the repository
```bash
git clone https://github.com/Eshab01/amazon_clone.git
cd amazon_clone
```

### 2. Set up the backend

```bash
cd server
cp .env.example .env          # fill in DATABASE_URL and other values
npm install

# Create the database (if not already created)
createdb amazon_clone

# Run the schema
psql -d amazon_clone -f src/db/schema.sql

# Seed sample data (1 user, 5 categories, 30+ products)
node src/db/seed.js

# Start dev server
npm run dev
```

The API will be available at `http://localhost:4000`.

### 3. Set up the frontend

```bash
cd client
cp .env.example .env          # set VITE_API_BASE_URL=http://localhost:4000/api
npm install
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Database Schema

```
users           — id (UUID), email, name
categories      — id (UUID), name, slug (unique)
products        — id, category_id, name, description, price_paise (int), stock_quantity,
                  image_urls (varchar[]), rating, review_count
cart_items      — id, user_id, product_id, quantity  (unique: user_id + product_id)
orders          — id, user_id, subtotal_paise, total_paise, shipping_address, status
order_items     — id, order_id, product_id, quantity, unit_price_paise
```

> **Money is stored as integer paise** (e.g. ₹499 → `49900`). The frontend `formatCurrency()` utility converts paise to INR display.

---

## API Endpoints

### Products
| Method | Path | Description |
|---|---|---|
| GET | `/api/products` | List products. Query: `search`, `category`, `page`, `limit` |
| GET | `/api/products/:id` | Single product |
| GET | `/api/categories` | List all categories |

### Cart  *(uses default user — see Assumptions)*
| Method | Path | Body | Description |
|---|---|---|---|
| GET | `/api/cart` | — | Get cart items with product details |
| POST | `/api/cart` | `{ product_id, quantity }` | Add item (or increment quantity) |
| PATCH | `/api/cart/:itemId` | `{ quantity }` | Update item quantity |
| DELETE | `/api/cart/:itemId` | — | Remove item |
| DELETE | `/api/cart` | — | Clear entire cart |

### Orders
| Method | Path | Body | Description |
|---|---|---|---|
| POST | `/api/orders` | `{ shipping_address }` | Place order from cart (DB transaction) |
| GET | `/api/orders/:id` | — | Fetch order with items |
| GET | `/api/orders` | — | Order history for default user |

#### `POST /api/orders` Transaction
1. Fetches cart items with `FOR UPDATE` lock on products
2. Validates non-empty cart and sufficient stock for each item
3. Creates the order with totals in paise
4. Inserts `order_items` with `unit_price_paise` captured at purchase time
5. Atomically decrements `stock_quantity` (`WHERE stock_quantity >= $1`)
6. Clears the cart
7. `ROLLBACK` on any failure

---

## Assumptions

- **Single default user**: No authentication is implemented. All cart and order operations use a single pre-seeded user (`DEFAULT_USER_ID = 00000000-0000-0000-0000-000000000001`).
- **Free shipping**: No shipping fee is applied; `subtotal_paise = total_paise`.
- **Integer paise**: All monetary values in the database are stored as integers in paise (1 INR = 100 paise). The `formatCurrency()` utility in the frontend handles conversion.
- **Image URLs**: Products use placeholder images from `picsum.photos`. Replace with real CDN URLs in production.