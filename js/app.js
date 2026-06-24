import {db, collection, getDocs, addDoc } from "./servicios/serviciosBd.js"
    // LLama a la funciòn para activar toda la pagina
    async function cargarProductos() {
      let contenedor = document.getElementById("contenedor-productos")
      contenedor.innerHTML= "" //limpiar antes de cargar todo 
      
      const resultado = await getDocs(collection(db,"productos")) 

      resultado.forEach((doc) => { // los documentos que obtiene de doc son los siguientes campos
        //busca campos en id documentos de firebase
        let prod = doc.data()
          //crea un html dentro de js de el carrusel productos 
          contenedor.innerHTML += `
          <article class="tarjeta-producto">
          <h6>${prod.nombre} </h6> 
          <img src="${prod.imagen}" "alt="${prod.nombre} ">
          <p>Bs. ${prod.precio}</p>
          <p>Cantidad:${prod.stock}</p>
          <button class="btn-añadir">Añadir</button>
          </article>
          `
      })
    }
    cargarProductos()
   

    /*Bueno aqui son los botones de las actividades*/ 
    document.getElementById("btn-comprar").addEventListener("click",abrirModal)
    document.getElementById("btn-cancelar").addEventListener("click",cerrarModal)
    /*REPORTES*/
    
    document.getElementById("btn-datos").addEventListener("click", async function () {
      console.log("boton presionado")
      let nombre =document.getElementById("web-nombre").value
      let ci =document.getElementById("web-id").value 
      let celular = document.getElementById("web-telefono").value
      
      await addDoc(collection(db, "clientes"), {
      nombre:   nombre,
      ci:       ci,
      telefono: celular,
      fecha:    new Date().toLocaleDateString()
      })

      alert("La compra se hizo correctamente")

      
    })

    function abrirModal() {
      document.getElementById("modal").classList.add("visible")
    }
    function cerrarModal() {
      document.getElementById("modal").classList.remove("visible")
    } 
    

    

    


    



