import pool from '../config/db.js';

const DEFAULT_USER_ID = process.env.DEFAULT_USER_ID;

// POST /api/orders  { shipping_address }
export const placeOrder = async (req, res, next) => {
  const { shipping_address } = req.body;

  if (!shipping_address || !shipping_address.trim()) {
    return res.status(400).json({ error: 'shipping_address is required' });
  }

  const client = await pool.connect();
  try {
    await client.query('BEGIN');

    // 1. Fetch cart items with current prices — lock rows to prevent concurrent oversell
    const { rows: cartItems } = await client.query(
      `SELECT
         ci.id,
         ci.quantity,
         p.id             AS product_id,
         p.name           AS product_name,
         p.price_paise,
         p.stock_quantity
       FROM cart_items ci
       JOIN products p ON p.id = ci.product_id
       WHERE ci.user_id = $1
       FOR UPDATE OF p`,
      [DEFAULT_USER_ID],
    );

    if (!cartItems.length) {
      await client.query('ROLLBACK');
      return res.status(400).json({ error: 'Cart is empty' });
    }

    // 2. Validate stock for every item
    for (const item of cartItems) {
      if (item.stock_quantity < item.quantity) {
        await client.query('ROLLBACK');
        return res.status(409).json({
          error: `Insufficient stock for "${item.product_name}". Available: ${item.stock_quantity}`,
        });
      }
    }

    // 3. Calculate totals (all in paise)
    const subtotal_paise = cartItems.reduce(
      (sum, item) => sum + item.price_paise * item.quantity,
      0,
    );
    const total_paise = subtotal_paise; // no shipping fee for now

    // 4. Create the order
    const { rows: [order] } = await client.query(
      `INSERT INTO orders (user_id, subtotal_paise, total_paise, shipping_address, status)
       VALUES ($1, $2, $3, $4, 'pending')
       RETURNING *`,
      [DEFAULT_USER_ID, subtotal_paise, total_paise, shipping_address.trim()],
    );

    // 5. Insert order_items and atomically decrement stock
    for (const item of cartItems) {
      await client.query(
        `INSERT INTO order_items (order_id, product_id, quantity, unit_price_paise)
         VALUES ($1, $2, $3, $4)`,
        [order.id, item.product_id, item.quantity, item.price_paise],
      );

      // Atomic decrement — will fail if stock somehow dipped below required amount
      const { rowCount } = await client.query(
        `UPDATE products
         SET stock_quantity = stock_quantity - $1
         WHERE id = $2 AND stock_quantity >= $1`,
        [item.quantity, item.product_id],
      );

      if (rowCount === 0) {
        await client.query('ROLLBACK');
        return res.status(409).json({
          error: `Insufficient stock for "${item.product_name}" (concurrent update).`,
        });
      }
    }

    // 6. Clear the cart
    await client.query('DELETE FROM cart_items WHERE user_id = $1', [DEFAULT_USER_ID]);

    await client.query('COMMIT');
    res.status(201).json(order);
  } catch (err) {
    await client.query('ROLLBACK');
    next(err);
  } finally {
    client.release();
  }
};

// GET /api/orders/:id
export const getOrder = async (req, res, next) => {
  try {
    const { id } = req.params;

    const { rows: [order] } = await pool.query(
      `SELECT * FROM orders WHERE id = $1 AND user_id = $2`,
      [id, DEFAULT_USER_ID],
    );

    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    const { rows: items } = await pool.query(
      `SELECT
         oi.*,
         p.name,
         p.image_urls,
         p.price_paise AS current_price_paise
       FROM order_items oi
       JOIN products p ON p.id = oi.product_id
       WHERE oi.order_id = $1`,
      [id],
    );

    res.json({ ...order, items });
  } catch (err) {
    next(err);
  }
};

// GET /api/orders — order history for default user
export const listOrders = async (_req, res, next) => {
  try {
    const { rows: orders } = await pool.query(
      `SELECT * FROM orders WHERE user_id = $1 ORDER BY created_at DESC`,
      [DEFAULT_USER_ID],
    );

    // Attach items to each order
    const result = await Promise.all(
      orders.map(async (order) => {
        const { rows: items } = await pool.query(
          `SELECT oi.*, p.name, p.image_urls
           FROM order_items oi
           JOIN products p ON p.id = oi.product_id
           WHERE oi.order_id = $1`,
          [order.id],
        );
        return { ...order, items };
      }),
    );

    res.json(result);
  } catch (err) {
    next(err);
  }
};
