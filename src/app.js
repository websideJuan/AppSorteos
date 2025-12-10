import handlerForm from './form.js';
import { showSlowTime } from './lottery.js';

const formLottery = document.getElementById('form-lottery');
const addParticipant = document.getElementById('add-participant');

export const initApp = () => {
  addParticipant.addEventListener('click', function (e) {
    const res = handlerForm(e);
    if (res === false) {
      console.log("No se pudo agregar el participante");
      return
    }

    let participants = JSON.parse(localStorage.getItem('participants')) || [];
    participants.push(res);

    localStorage.setItem('participants', JSON.stringify(participants));
  });
  
  formLottery.addEventListener('submit', function (e) {
    e.preventDefault();
    const confirmed = confirm('¿Estás seguro de iniciar el sorteo?');
    if (confirmed) {
      const listOfParticipants = JSON.parse(localStorage.getItem('participants')) || [];
      
      showSlowTime(listOfParticipants);
    } else {
      console.log("Sorteo cancelado");
    }
  });
} 

