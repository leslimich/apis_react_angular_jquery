const express = require('express');
const { Pool } = require('pg');
const cors = require('cors');

const app = express();
const PORT = 5003; // Puerto asignado para Préstamos

// Middlewares
app.use(cors());
app.use(express.json());

// Configuración de la conexión a PostgreSQL
const pool = new Pool({
    user: 'admin_biblioteca',          
    host: 'localhost',
    database: 'bd_prestamo',   // Base de datos de préstamos
    password: '1234',  // Pon tu contraseña real de Postgres
    port: 5432,
});

// === RUTAS DEL API ===

// 1. Obtener todos los préstamos (GET)
app.get('/api/prestamos', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM prestamos ORDER BY id DESC');
        res.json(result.rows);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al obtener préstamos');
    }
});

// 2. Registrar un préstamo (POST)
app.post('/api/prestamos', async (req, res) => {
    try {
        const { id_libro, id_autor } = req.body;
        // La fecha se inserta automáticamente como CURRENT_DATE según el esquema SQL
        const newPrestamo = await pool.query(
            'INSERT INTO prestamos (id_libro, id_autor) VALUES ($1, $2) RETURNING *',
            [id_libro, id_autor]
        );
        res.status(201).json(newPrestamo.rows[0]);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Error en el servidor al registrar el préstamo');
    }
});

// Iniciar Servidor
app.listen(PORT, () => {
    console.log(`Microservicio de Préstamos corriendo en http://localhost:${PORT}`);
});
