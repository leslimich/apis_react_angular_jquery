import { useState, useEffect, useCallback } from 'react';

export default function Prestamos({ refreshTrigger }) {
    const [prestamos, setPrestamos] = useState([]);
    const [autores, setAutores] = useState([]);
    const [libros, setLibros] = useState([]);
    const [form, setForm] = useState({ id_libro: '', id_autor: '' });

    const cargarListasDesplegables = useCallback(async () => {
        try {
            const resAutores = await fetch("http://localhost:5001/api/autores");
            const dataAutores = await resAutores.json();
            setAutores(dataAutores);

            const resLibros = await fetch("http://localhost:5002/api/libros");
            const dataLibros = await resLibros.json();
            setLibros(dataLibros);
        } catch (err) {
            console.error("Error cargando selectores para préstamos:", err);
        }
    }, []);

    const cargarPrestamos = useCallback(async () => {
        try {
            const res = await fetch("http://localhost:5003/api/prestamos");
            const data = await res.json();
            setPrestamos(data);
        } catch (err) {
            console.error("Error al cargar historial de préstamos:", err);
        }
    }, []);

    useEffect(() => {
        cargarListasDesplegables();
        cargarPrestamos();
    }, [refreshTrigger, cargarListasDesplegables, cargarPrestamos]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch("http://localhost:5003/api/prestamos", {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    id_libro: parseInt(form.id_libro),
                    id_autor: parseInt(form.id_autor)
                })
            });
            if (res.ok) {
                alert("¡Préstamo registrado con éxito!");
                setForm({ id_libro: '', id_autor: '' });
                cargarPrestamos();
            }
        } catch (err) {
            alert("Error al registrar préstamo");
        }
    };

    return (
        <div className="card prestamos">
            <h2> Módulo Préstamos (API 5003)</h2>
            <form onSubmit={handleSubmit}>
                <label>Selecciona Libro:</label>
                <select required value={form.id_libro} onChange={e => setForm({...form, id_libro: e.target.value})}>
                    <option value="">-- Seleccionar --</option>
                    {libros.map(l => <option key={l.id} value={l.id}>{l.nombre}</option>)}
                </select>

                <label>Selecciona Autor:</label>
                <select required value={form.id_autor} onChange={e => setForm({...form, id_autor: e.target.value})}>
                    <option value="">-- Seleccionar --</option>
                    {autores.map(a => <option key={a.id} value={a.id}>{a.nombre} {a.apellido_paterno}</option>)}
                </select>
                <button type="submit">Registrar Préstamo</button>
            </form>
            <h3>Historial de Préstamos</h3>
            <ul>
                {prestamos.map(p => {
                    const f = new Date(p.fecha).toLocaleDateString('es-MX');
                    return (
                        <li key={p.id}>
                            <span> Libro ID: {p.id_libro}  Autor ID: {p.id_autor}</span>
                            <span className="badge">{f}</span>
                        </li>
                    );
                })}
            </ul>
        </div>
    );
}