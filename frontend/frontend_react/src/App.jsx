import { useState } from 'react';
import Autores from './components/Autores';
import Libros from './components/Libros';
import Prestamos from './components/Prestamos';
import './App.css';

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  return (
    <div className="app-container">
      <h1> Panel General Biblioteca - Frontend en React</h1>
      <div className="grid-biblioteca">
        <Autores onAutorAgregado={triggerRefresh} />
        <Libros onLibroAgregado={triggerRefresh} />
        <Prestamos refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
}

export default App;