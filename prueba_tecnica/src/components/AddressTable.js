import React from "react";

function AddressTable({ addresses, onEdit, onDelete }) {
  return (
    <table className="address-table">
      <thead>
        <tr>
          <th>Calle</th>
          <th>Ciudad</th>
          <th>Colonia</th>
          <th>Código Postal</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {addresses.map((a) => (
          <tr key={a.id}>
            <td>{a.Calle}</td>
            <td>{a.Ciudad}</td>
            <td>{a.Colonia}</td>
            <td>{a.CodigoPosta}</td>
            <td>
              <button className="btn-edit" onClick={() => onEdit(a)}>✏️ Editar</button>
              <button className="btn-delete" onClick={() => onDelete(a.id)}>🗑️ Eliminar</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AddressTable;