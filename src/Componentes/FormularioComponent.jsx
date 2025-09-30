import { useState } from 'react';
import Tabla from './TablaComponent'; 

function Persona() { 
    const [nombre, setNombre] = useState('');
    const [apellido, setApellido] = useState('');
    const [personas, setPersonas] = useState([]);

    const guardarPersona = () => {
        setPersonas([
            ...personas,
            { nombre, apellido }
        ]);
        setNombre('');
        setApellido('');
    };

    return (
        <div>
            <textarea onChange={(e) => setNombre(e.target.value)} value={nombre} placeholder="Nombre"></textarea>
            <textarea onChange={(e) => setApellido(e.target.value)} value={apellido} placeholder="Apellido"></textarea>
            <button onClick={guardarPersona}>Guardar</button>
            <Tabla datos={personas} />
        </div>
    );
}
export default Persona;