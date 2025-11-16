//! se modifica el titulo del toDo.html
//document.getElementById("titulo").innerHTML ="hola a todos"

document.getElementById("boton").addEventListener("click",function(){
    const input=document.getElementById("nueva-tarea")
    const texto=input.value;
    if (texto){
        const li=document.createElement("li")
        li.className = "list-group-item d-flex";
        const caja=document.createElement("input")
        const estilo=document.createElement("label")
        const boton=document.createElement("button")
        boton.type="button"
        boton.className="boton ms-auto"
        boton.textContent = "Borrar Tarea";
        li.appendChild(caja)
        caja.type="checkbox"
        caja.className="form-check-input me-1";
        li.appendChild(estilo)
        estilo.className="form-check-label"
        estilo.textContent=texto;
        li.appendChild(boton)
        document.getElementById("lista-tareas").appendChild(li)
        mostrarAlerta();
        boton.addEventListener("click",function(){
            li.remove();
        })
        input.value=""
        const alertList = document.querySelectorAll('.alert')
const alerts = [...alertList].map(element => new bootstrap.Alert(element))
function mostrarAlerta() {
  const alerta = document.getElementById("alerta");

  alerta.style.display = "flex";
  alerta.classList.add("show");

  setTimeout(() => {
    alerta.classList.remove("show");
    setTimeout(() => alerta.style.display = "none", 150); 
  }, 2000);
}
    }
})