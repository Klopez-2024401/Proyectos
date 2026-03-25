import React from "react";

function Estudiantes({ estudiantes }) {

  const data = (
    estudiantes ?? [
      { id: 1, nombre: "Mark", apellido: "Otto", carrera: "Ingeniería", edad: 20, carnet: "12345" },
      { id: 2, nombre: "Jacob", apellido: "Thornton", carrera: "Medicina", edad: 22, carnet: "67890" },
      { id: 3, nombre: "Larry", apellido: "Bird", carrera: "Derecho", edad: 21, carnet: "54321" },
    ]
  );

  return (
    <div>
      <h2>Lista de estudiantes</h2>
      <table className="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Apellido</th>
            <th>CARRERA</th>
            <th>EDAD</th>
            <th>CARNET</th>
          </tr>
        </thead>
        <tbody>
          {data.map((est) => (
            <tr key={est.id}>
              <td>{est.id}</td>
              <td>{est.nombre}</td>
              <td>{est.apellido}</td>
              <td>{est.carrera}</td>
              <td>{est.edad}</td>
              <td>{est.carnet}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Estudiantes;