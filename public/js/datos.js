 // Arreglo principal
    let datos_generales = [];

    // Referencias a elementos
    const nombreInput = document.getElementById("nombre");
    const semestreInput = document.getElementById("semestre");
    const carreraInput = document.getElementById("carrera");
    const horaInput = document.getElementById("hora");
    const tablaBody = document.getElementById("tablaBody");
    const btnAgregar = document.getElementById("btnAgregar");

    // Evento click en botón
    btnAgregar.addEventListener("click", () => {
      const nombre = nombreInput.value.trim();
      const semestre = parseInt(semestreInput.value);
      const carrera = carreraInput.value.trim();
      const hora = parseInt(horaInput.value);

      if (nombre && semestre && carrera && hora) {
        // Verificar si la persona ya existe
        let persona = datos_generales.find(p => p.nombre.toLowerCase() === nombre.toLowerCase());

        if (persona) {
          persona.horas.push(hora);
        } else {
          datos_generales.push({
            nombre,
            semestre,
            carrera,
            horas: [hora]
          });
        }

        // Mostrar datos en tabla
        renderTabla();

        // Limpiar inputs
        nombreInput.value = "";
        semestreInput.value = "";
        carreraInput.value = "";
        horaInput.value = "";
      } else {
        alert("⚠️ Por favor llena todos los campos.");
      }
    });

    // Función para renderizar la tabla
    function renderTabla() {
      tablaBody.innerHTML = "";
      datos_generales.forEach(({nombre, semestre, carrera, horas}) => {
        const row = `
          <tr>
            <td>${nombre}</td>
            <td>${semestre}</td>
            <td>${carrera}</td>
            <td>${horas.join(", ")}</td>
          </tr>
        `;
        tablaBody.innerHTML += row;
      });
    }