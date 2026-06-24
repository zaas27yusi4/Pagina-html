import {db, collection, getDocs, addDoc } from "./servicios/serviciosBd.js"
 async function cargarReporte() {
      let cuerpo = document.getElementById("cuerpo-tabla")
      cuerpo.innerHTML= ""

      const resultado = await getDocs(collection(db,"clientes"))
      resultado.forEach((doc) => {
        let rep =doc.data()
        cuerpo.innerHTML += `
          <tr>
            <td>${rep.nombre}</td>
            <td>${rep.ci}</td>
            <td>${rep.telefono}</td>
            <td>${rep.fecha}</td>
          </tr>
        `
      })
    }
 cargarReporte()
document.getElementById("btn-reportes").addEventListener("click",abrirModalReporte) 
document.getElementById("btn-reportes-cerrar").addEventListener("click",cerrarModalReporte)

 function abrirModalReporte() {
      document.getElementById("seccion-reportes").classList.add("visible")
    }
    function cerrarModalReporte() {
      document.getElementById("seccion-reportes").classList.remove("visible")
    } 

