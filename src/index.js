import express from 'express';
import mysql from 'mysql2/promise';

const pool = mysql.createPool({
  host: process.env.DB_HOST ?? 'localhost',
  user: process.env.DB_USER ?? 'inv',
  password: process.env.DB_PASSWORD ?? 'inv',
  database: process.env.DB_NAME ?? 'inventory',
});

const app = express();
app.use(express.json());

app.get('/warehouses', async (_req, res) => {
  const [rows] = await pool.query('SELECT * FROM warehouses');
  res.json(rows);
});

app.get('/stock', async (req, res) => {
  const sku = req.query.sku;
  const sql = sku
    ? 'SELECT w.code, s.sku, s.qty FROM stock s JOIN warehouses w ON w.id = s.warehouse_id WHERE s.sku = ?'
    : 'SELECT w.code, s.sku, s.qty FROM stock s JOIN warehouses w ON w.id = s.warehouse_id';
  const [rows] = await pool.query(sql, sku ? [sku] : []);
  res.json(rows);
});

app.post('/movements', async (req, res) => {
  const { warehouse_id, sku, delta, reason } = req.body;
  const conn = await pool.getConnection();
  try {
    await conn.beginTransaction();
    await conn.query(
      'INSERT INTO movements (warehouse_id, sku, delta, reason) VALUES (?, ?, ?, ?)',
      [warehouse_id, sku, delta, reason ?? null],
    );
    await conn.query(
      'UPDATE stock SET qty = qty + ? WHERE warehouse_id = ? AND sku = ?',
      [delta, warehouse_id, sku],
    );
    await conn.commit();
    res.status(201).json({ ok: true });
  } catch (e) {
    await conn.rollback();
    res.status(400).json({ error: e.message });
  } finally {
    conn.release();
  }
});

app.listen(4300, () => console.log('inventory-mysql :4300'));
