import { useEffect, useState } from "react";
import { getAddresses, createAddress, updateAddress, deleteAddress } from "./services/api";
import './App.css';
import Swal from "sweetalert2";
import AddressForm from "./components/AddressForm";
import AddressTable from "./components/AddressTable";

function App() {
  const [addresses, setAddresses] = useState([]);
  const [form, setForm] = useState({ Calle: "", Ciudad: "", Colonia: "", CodigoPosta: "" });
  const [editingId, setEditingId] = useState(null);

  // Cargar direcciones al inicio
  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    try {
      const res = await getAddresses();
      setAddresses(res.data);
    } catch (error) {
      console.error("Error cargando direcciones:", error);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validaciones
    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const soloNumeros = /^\d{5}$/;

    if (!soloLetras.test(form.Calle)) {
      Swal.fire({ icon: "warning", title: "Campo inválido", text: "Calle solo debe contener letras." });
      return;
    }
    if (!soloLetras.test(form.Ciudad)) {
      Swal.fire({ icon: "warning", title: "Campo inválido", text: "Ciudad solo debe contener letras." });
      return;
    }
    if (!soloLetras.test(form.Colonia)) {
      Swal.fire({ icon: "warning", title: "Campo inválido", text: "Colonia solo debe contener letras." });
      return;
    }
    if (!soloNumeros.test(form.CodigoPosta)) {
      Swal.fire({ icon: "warning", title: "Campo inválido", text: "Código Postal debe ser un número de 5 dígitos." });
      return;
    }

    // Formatear datos
    const formattedForm = {
      Calle: capitalizeWords(form.Calle),
      Ciudad: capitalizeWords(form.Ciudad),
      Colonia: capitalizeWords(form.Colonia),
      CodigoPosta: form.CodigoPosta
    };

    try {
      if (editingId) {
        await updateAddress(editingId, formattedForm);
        Swal.fire({
          icon: "success",
          title: "Actualizado",
          text: "El registro se actualizó correctamente",
          timer: 2000,
          showConfirmButton: false,
        });
      } else {
        await createAddress(formattedForm);
        Swal.fire({
          icon: "success",
          title: "Guardado",
          text: "El registro se guardó correctamente",
          timer: 2000,
          showConfirmButton: false,
        });
      }

      setForm({ Calle: "", Ciudad: "", Colonia: "", CodigoPosta: "" });
      setEditingId(null);
      loadAddresses();
    } catch (error) {
      console.error("Error guardando dirección:", error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "No se pudo guardar el registro",
      });
    }
  };

  //Diseño de la ventana modal para editar
  const handleEdit = (addr) => {
    let calle = addr.Calle || "";
    let ciudad = addr.Ciudad || "";
    let colonia = addr.Colonia || "";
    let codigoPosta = addr.CodigoPosta || "";

    Swal.fire({
      title: 'Editar dirección',
      width: 600,
      customClass: {
        popup: 'swal2-edit-popup'
      },
      html: `
      <div style="text-align:left; display: flex; flex-direction: column; gap: 1.5rem;">
        <div style="display: flex; flex-direction: column;">
          <label for="swal-input1" style="font-weight:bold; margin-bottom:0.3rem;">Calle</label>
          <input id="swal-input1" class="swal2-input" value="${calle}" style="margin-bottom:0.2rem;">
          <div id="error-calle" style="color:red;font-size:0.9em; margin-top:0.1rem;"></div>
        </div>
        <div style="display: flex; flex-direction: column;">
          <label for="swal-input2" style="font-weight:bold; margin-bottom:0.3rem;">Ciudad</label>
          <input id="swal-input2" class="swal2-input" value="${ciudad}" style="margin-bottom:0.2rem;">
          <div id="error-ciudad" style="color:red;font-size:0.9em; margin-top:0.1rem;"></div>
        </div>
        <div style="display: flex; flex-direction: column;">
          <label for="swal-input3" style="font-weight:bold; margin-bottom:0.3rem;">Colonia</label>
          <input id="swal-input3" class="swal2-input" value="${colonia}" style="margin-bottom:0.2rem;">
          <div id="error-colonia" style="color:red;font-size:0.9em; margin-top:0.1rem;"></div>
        </div>
        <div style="display: flex; flex-direction: column;">
          <label for="swal-input4" style="font-weight:bold; margin-bottom:0.3rem;">Código Postal</label>
          <input id="swal-input4" class="swal2-input" maxlength="5" value="${codigoPosta}" style="margin-bottom:0.2rem;">
          <div id="error-codigoPosta" style="color:red;font-size:0.9em; margin-top:0.1rem;"></div>
        </div>
      </div>
    `,
      focusConfirm: false,
      showCancelButton: true,
      confirmButtonText: 'Actualizar',
      didOpen: () => {
        // Limita el campo Código Postal a solo números y máximo 5 caracteres
        document.getElementById('swal-input4').addEventListener('input', (e) => {
          let value = e.target.value.replace(/\D/g, '').slice(0, 5);
          e.target.value = value;
        });
      },
      preConfirm: () => {
        const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
        const soloNumeros = /^\d{5}$/;
        let calle = document.getElementById('swal-input1').value;
        let ciudad = document.getElementById('swal-input2').value;
        let colonia = document.getElementById('swal-input3').value;
        let codigoPosta = document.getElementById('swal-input4').value;

        let valid = true;

        // Limpiar mensajes previos
        document.getElementById('error-calle').textContent = "";
        document.getElementById('error-ciudad').textContent = "";
        document.getElementById('error-colonia').textContent = "";
        document.getElementById('error-codigoPosta').textContent = "";

        if (!soloLetras.test(calle)) {
          document.getElementById('error-calle').textContent = "Solo letras.";
          valid = false;
        }
        if (!soloLetras.test(ciudad)) {
          document.getElementById('error-ciudad').textContent = "Solo letras.";
          valid = false;
        }
        if (!soloLetras.test(colonia)) {
          document.getElementById('error-colonia').textContent = "Solo letras.";
          valid = false;
        }
        if (!soloNumeros.test(codigoPosta)) {
          document.getElementById('error-codigoPosta').textContent = "Debe ser un número de 5 dígitos.";
          valid = false;
        }

        if (!valid) return false;

        return {
          Calle: capitalizeWords(calle),
          Ciudad: capitalizeWords(ciudad),
          Colonia: capitalizeWords(colonia),
          CodigoPosta: codigoPosta,
        };
      }
    }).then(async (result) => {
      if (result.isConfirmed && result.value) {
        try {
          await updateAddress(addr.id, result.value);
          Swal.fire({
            icon: "success",
            title: "Actualizado",
            text: "El registro se actualizó correctamente",
            timer: 2000,
            showConfirmButton: false,
          });
          loadAddresses();
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "No se pudo actualizar el registro",
          });
        }
      }
    });
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "¿Estás seguro?",
      text: "Esta acción eliminará el registro permanentemente.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Sí, eliminar",
      cancelButtonText: "Cancelar"
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await deleteAddress(id);
          Swal.fire({
            icon: "success",
            title: "Eliminado",
            text: "Registro eliminado correctamente",
            timer: 2000,
            showConfirmButton: false,
          });
          loadAddresses();
        } catch (error) {
          Swal.fire({
            icon: "error",
            title: "Error",
            text: "No se pudo eliminar el registro",
          });
        }
      }
    });
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <h1>Registro de Direcciones</h1>
      <AddressForm form={form} onChange={handleChange} onSubmit={handleSubmit} />
      <AddressTable addresses={addresses} onEdit={handleEdit} onDelete={handleDelete} />
    </div>
  );
}


function capitalizeWords(str) {
  return str.replace(/\w\S*/g, (w) =>
    w.charAt(0).toUpperCase() + w.slice(1).toLowerCase()
  );
}

export default App;
