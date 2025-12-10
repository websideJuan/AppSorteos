import handlerForm from './form.js';
const formLottery = document.getElementById('form-lottery');

export const initApp = () => {
  formLottery.addEventListener('submit', function (e) {
    const res = handlerForm(e);
    if (!res) {
      console.log("No se pudo agregar el participante");
    } 
  });
  
} 

