import React from "react";

function AddressForm({ form, onChange, onSubmit }) {
  return (
    <form onSubmit={onSubmit} style={{ marginBottom: "2rem" }}>
      <div className="form-group">
        <label htmlFor="calle">Calle</label>
        <input
          id="calle"
          type="text"
          name="Calle"
          placeholder="Calle"
          value={form.Calle}
          onChange={onChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="ciudad">Ciudad</label>
        <input
          id="ciudad"
          type="text"
          name="Ciudad"
          placeholder="Ciudad"
          value={form.Ciudad}
          onChange={onChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="colonia">Colonia</label>
        <input
          id="colonia"
          type="text"
          name="Colonia"
          placeholder="Colonia"
          value={form.Colonia}
          onChange={onChange}
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="codigoPosta">Código Postal</label>
        <input
          id="codigoPosta"
          type="text"
          name="CodigoPosta"
          placeholder="Código Postal"
          value={form.CodigoPosta}
          maxLength={5}
          onChange={onChange}
          required
        />
      </div>
      <button type="submit" style={{ marginLeft: "1rem" }}>
        Crear
      </button>
    </form>
  );
}

export default AddressForm;