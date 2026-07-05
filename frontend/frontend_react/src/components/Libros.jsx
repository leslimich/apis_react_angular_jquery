import { useState, useEffect } from 'react';

export default function Libros({ onLibroAgregado }) {
    const [libros, setLibros] = useState([]);
    const [form, setForm] = useState({ nombre: '', paginas: '', descripcion: '' });

    const API_URL = "http://localhost:5002/api/libros";

    const cargarLibros = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setLibros(data);
            if (onLibroAgregado) onLibroAgregado();
        } catch (err) {
            console.error("Error al cargar libros:", err);
        }
    };

    useEffect(() => {
        cargarLibros();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ ...form, paginas: parseInt(form.paginas) })
            });
            if (res.ok) {
                alert("Libro guardado correctamente");
                setForm({ nombre: '', paginas: '', descripcion: '' });
                cargarLibros();
            }
        } catch (err) {
            alert("No se pudo conectar con la API de Libros");
        }
    };

    return (
        <div className="card libros">
            <h2> Módulo Libros (API 5002)</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Título del Libro" required value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                <input type="number" placeholder="Páginas" required value={form.paginas} onChange={e => setForm({...form, paginas: e.target.value})} />
                <input type="text" placeholder="Descripción" value={form.descripcion} onChange={e => setForm({...form, descripcion: e.target.value})} />
                <button type="submit">Guardar Libro</button>
            </form>
            <h3>Inventario</h3>
            <ul>
                {libros.map(l => (
                    <li key={l.id}><span><b>{l.nombre}</b> ({l.paginas} pág.)</span> <span className="badge">ID: {l.id}</span></li>
                ))}
            </ul>
        </div>
    );
}