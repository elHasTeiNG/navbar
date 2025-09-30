import { useState } from 'react';
const TablaComponent = ({ datos }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Apellido</th>
        </tr>
      </thead>
      <tbody>
        {datos.map((p, idx) => (
          <tr key={idx}>
            <td>{p.nombre} {p.apellido}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default TablaComponent;