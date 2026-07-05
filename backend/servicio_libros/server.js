const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 5002; // Puerto asignado para Libros

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
    user: 'admin_biblioteca',          
    host: 'localhost',
    database: 'bd_libros',     // Base de datos de libros
    password: '1234', // Pon tu contraseña real de Postgres
    port: 5432,
});

// === RUTAS DEL API ===

// 1. Obtener todos los libros (GET)
app.get('/api/libros', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM libros ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al obtener libros');
    }
});

// 2. Crear un libro (POST)
app.post('/api/libros', async (req, res) => {
    try {
        const { nombre, paginas, descripcion } = req.body;
        const newLibro = await pool.query(
            'INSERT INTO libros (nombre, paginas, descripcion) VALUES ($1, $2, $3) RETURNING *',
            [nombre, paginas, descripcion]
        );
        res.status(201).json(newLibro.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al guardar el libro');
    }
});

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`Microservicio de Libros corriendo en http://localhost:${PORT}`);
});
