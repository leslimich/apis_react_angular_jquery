import { useState, useEffect } from 'react';

export default function Autores({ onAutorAgregado }) {
    const [autores, setAutores] = useState([]);
    const [form, setForm] = useState({ nombre: '', apellido_paterno: '', apellido_materno: '' });

    const API_URL = "http://localhost:5001/api/autores";

    const cargarAutores = async () => {
        try {
            const res = await fetch(API_URL);
            const data = await res.json();
            setAutores(data);
            if (onAutorAgregado) onAutorAgregado(); 
        } catch (err) {
            console.error("Error al cargar autores:", err);
        }
    };

    useEffect(() => {
        cargarAutores();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            if (res.ok) {
                alert("Autor guardado correctamente");
                setForm({ nombre: '', apellido_paterno: '', apellido_materno: '' });
                cargarAutores();
            }
        } catch (err) {
            alert("No se pudo conectar con la API de Autores");
        }
    };

    return (
        <div className="card autores">
            <h2> Módulo Autores (API 5001)</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Nombre" required value={form.nombre} onChange={e => setForm({...form, nombre: e.target.value})} />
                <input type="text" placeholder="Apellido Patern" required value={form.apellido_paterno} onChange={e => setForm({...form, apellido_paterno: e.target.value})} />
                <input type="text" placeholder="Apellido Matern" value={form.apellido_materno} onChange={e => setForm({...form, apellido_materno: e.target.value})} />
                <button type="submit">Guardar Autor</button>
            </form>
            <h3>Lista de Autores</h3>
            <ul>
                {autores.map(a => (
                    <li key={a.id}><span>{a.nombre} {a.apellido_paterno}</span> <span className="badge">ID: {a.id}</span></li>
                ))}
            </ul>
        </div>
    );
}