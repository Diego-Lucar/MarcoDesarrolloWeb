const btnRegistrar = document.getElementById("btnRegistrar");
const alertRegistro = document.getElementById("alert");

const mostrarAlerta = () => {
  alertRegistro.classList.remove("d-none");
   setTimeout(
    () => {
      alertRegistro.classList.add("d-none");
    }
   ,3000);
};

btnRegistrar.addEventListener("click", ()=>{
  mostrarAlerta();
});