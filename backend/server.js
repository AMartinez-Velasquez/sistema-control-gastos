const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const port = 3001;

// Configuración de la base de datos
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USERNAME || 'postgres',
  password: process.env.DB_PASSWORD || 'password',
  database: process.env.DB_NAME || 'gastos_db',
});

// Middleware
app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());

// Crear tablas si no existen
async function initDB() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS categorias (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        descripcion TEXT
      )
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS gastos (
        id SERIAL PRIMARY KEY,
        monto DECIMAL(10,2) NOT NULL,
        descripcion VARCHAR(255) NOT NULL,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        categoria_id INTEGER REFERENCES categorias(id)
      )
    `);
    
    await pool.query(`
      CREATE TABLE IF NOT EXISTS deudas_fijas (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(255) NOT NULL,
        monto DECIMAL(10,2) NOT NULL,
        fecha_vencimiento INTEGER NOT NULL,
        activa BOOLEAN DEFAULT true
      )
    `);
    
    console.log('Tablas creadas exitosamente');
  } catch (err) {
    console.error('Error creando tablas:', err);
  }
}

// Rutas de Categorías
app.get('/categorias', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM categorias ORDER BY nombre');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/categorias', async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    const result = await pool.query(
      'INSERT INTO categorias (nombre, descripcion) VALUES ($1, $2) RETURNING *',
      [nombre, descripcion]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rutas de Gastos
app.get('/gastos', async (req, res) => {
  try {
    const { mes, año } = req.query;
    let query = `
      SELECT g.*, c.nombre as categoria_nombre 
      FROM gastos g 
      JOIN categorias c ON g.categoria_id = c.id
    `;
    let params = [];
    
    if (mes && año) {
      query += ' WHERE EXTRACT(MONTH FROM g.fecha) = $1 AND EXTRACT(YEAR FROM g.fecha) = $2';
      params = [mes, año];
    }
    
    query += ' ORDER BY g.fecha DESC';
    
    const result = await pool.query(query, params);
    const gastos = result.rows.map(row => ({
      id: row.id,
      monto: row.monto,
      descripcion: row.descripcion,
      fecha: row.fecha,
      categoria: { id: row.categoria_id, nombre: row.categoria_nombre }
    }));
    
    res.json(gastos);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/gastos', async (req, res) => {
  try {
    const { monto, descripcion, categoriaId, fecha } = req.body;
    const fechaGasto = fecha ? new Date(fecha) : new Date();
    const result = await pool.query(
      'INSERT INTO gastos (monto, descripcion, categoria_id, fecha) VALUES ($1, $2, $3, $4) RETURNING *',
      [monto, descripcion, categoriaId, fechaGasto]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/gastos/reporte', async (req, res) => {
  try {
    const { mes, año } = req.query;
    let query = `
      SELECT g.monto, c.nombre as categoria_nombre 
      FROM gastos g 
      JOIN categorias c ON g.categoria_id = c.id
    `;
    let params = [];
    
    if (mes && año) {
      query += ' WHERE EXTRACT(MONTH FROM g.fecha) = $1 AND EXTRACT(YEAR FROM g.fecha) = $2';
      params = [mes, año];
    }
    
    const result = await pool.query(query, params);
    
    const totalGastos = result.rows.reduce((sum, row) => sum + parseFloat(row.monto), 0);
    const gastosPorCategoria = result.rows.reduce((acc, row) => {
      acc[row.categoria_nombre] = (acc[row.categoria_nombre] || 0) + parseFloat(row.monto);
      return acc;
    }, {});
    
    res.json({
      totalGastos,
      gastosPorCategoria,
      cantidadGastos: result.rows.length,
      periodo: mes && año ? `${mes}/${año}` : 'Todos'
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Rutas de Deudas Fijas
app.get('/deudas-fijas', async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM deudas_fijas ORDER BY nombre');
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/deudas-fijas', async (req, res) => {
  try {
    const { nombre, monto, fechaVencimiento, activa = true } = req.body;
    const result = await pool.query(
      'INSERT INTO deudas_fijas (nombre, monto, fecha_vencimiento, activa) VALUES ($1, $2, $3, $4) RETURNING *',
      [nombre, monto, fechaVencimiento, activa]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/deudas-fijas/:id/toggle', async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query(
      'UPDATE deudas_fijas SET activa = NOT activa WHERE id = $1 RETURNING *',
      [id]
    );
    res.json(result.rows[0]);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Inicializar base de datos y servidor
initDB().then(() => {
  app.listen(port, () => {
    console.log(`Backend corriendo en http://localhost:${port}`);
  });
});
