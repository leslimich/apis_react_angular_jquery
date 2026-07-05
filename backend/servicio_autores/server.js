const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 5001; // Usaremos el 5001 para autores, 5002 para libros, 5003 para préstamos

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
    user: 'admin_biblioteca',          // Tu usuario de Postgres
    host: 'localhost',
    database: 'bd_autores',    // La BD que creamos en el Paso 1
    password: '1234', // Cambia esto por tu contraseña de Postgres
    port: 5432,
});

// === RUTAS DEL API ===

// 1. Obtener todos los autores (GET)
app.get('/api/autores', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM autores ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al obtener autores');
    }
});

// 2. Crear un autor (POST)
app.post('/api/autores', async (req, res) => {
    try {
        const { nombre, apellido_paterno, apellido_materno } = req.body;
        const newAutor = await pool.query(
            'INSERT INTO autores (nombre, apellido_paterno, apellido_materno) VALUES ($1, $2, $3) RETURNING *',
            [nombre, apellido_paterno, apellido_materno]
        );
        res.status(201).json(newAutor.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al guardar el autor');
    }
});

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`Microservicio de Autores corriendo en http://localhost:${PORT}`);
});
