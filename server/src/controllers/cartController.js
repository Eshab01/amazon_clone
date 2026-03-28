import pool from '../config/db.js';

const DEFAULT_USER_ID = process.env.DEFAULT_USER_ID;

// GET /api/cart
export const getCart = async (req, res, next) => {
  try {
    const { rows } = await pool.query(
      `SELECT
         ci.id,
         ci.quantity,
         ci.user_id,
         p.id        AS product_id,
         p.name,
         p.price_paise,
         p.image_urls,
         p.stock_quantity,
         p.rating,
         c.name      AS category_name,
         c.slug      AS category_slug
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       JOIN categories c ON c.id = p.category_id
       WHERE ci.user_id = $1
       ORDER BY ci.created_at`,
      [DEFAULT_USER_ID],
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
};

// POST /api/cart  { product_id, quantity }
export const addToCart = async (req, res, next) => {
  try {
    const { product_id, quantity = 1 } = req.body;

    if (!product_id) {
      return res.status(400).json({ error: 'product_id is required' });
    }
    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'quantity must be a positive integer' });
    }

    const { rows } = await pool.query(
      `INSERT INTO cart_items (user_id, product_id, quantity)
       VALUES ($1, $2, $3)
       ON CONFLICT (user_id, product_id)
       DO UPDATE SET
         quantity   = cart_items.quantity + EXCLUDED.quantity,
         updated_at = NOW()
       RETURNING *`,
      [DEFAULT_USER_ID, product_id, quantity],
    );
    res.status(201).json(rows[0]);
  } catch (err) {
    next(err);
  }
};

// PATCH /api/cart/:itemId  { quantity }
export const updateCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({ error: 'quantity must be a positive integer >= 1' });
    }

    const { rows, rowCount } = await pool.query(
      `UPDATE cart_items
       SET quantity = $1, updated_at = NOW()
       WHERE id = $2 AND user_id = $3
       RETURNING *`,
      [quantity, itemId, DEFAULT_USER_ID],
    );

    if (rowCount === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
};

// DELETE /api/cart/:itemId
export const removeCartItem = async (req, res, next) => {
  try {
    const { itemId } = req.params;
    const { rowCount } = await pool.query(
      'DELETE FROM cart_items WHERE id = $1 AND user_id = $2',
      [itemId, DEFAULT_USER_ID],
    );

    if (rowCount === 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};

// DELETE /api/cart
export const clearCart = async (req, res, next) => {
  try {
    await pool.query(
      'DELETE FROM cart_items WHERE user_id = $1',
      [DEFAULT_USER_ID],
    );
    res.status(204).end();
  } catch (err) {
    next(err);
  }
};
