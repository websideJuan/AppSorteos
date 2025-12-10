import { initApp } from './src/app.js';
const winnersList = document.getElementById("winners-list");
const listOfParticipants = [
  { id: 1, name: "Juan" },
  { id: 2, name: "Pedro" },
  { id: 3, name: "Maria" },
  { id: 4, name: "Luisa" },
  { id: 5, name: "Ana" },
  { id: 6, name: "Carlos" },
  { id: 7, name: "Sofia" },
  { id: 8, name: "Miguel" },
  { id: 9, name: "Laura" },
  { id: 10, name: "Diego" },
  { id: 11, name: "Elena" },
  { id: 12, name: "Javier" },
  { id: 13, name: "Carmen" },
  { id: 14, name: "Rafael" },
  { id: 15, name: "Isabel" },
  { id: 16, name: "Fernando" },
  { id: 17, name: "Patricia" },
  { id: 18, name: "Andres" },
  { id: 19, name: "Marta" },
  { id: 20, name: "Sergio" },
  { id: 21, name: "Gloria" },
  { id: 22, name: "Alberto" },
  { id: 23, name: "Natalia" },
  { id: 24, name: "Victor" },
  { id: 25, name: "Silvia" },
  { id: 26, name: "Jorge" },
  { id: 27, name: "Monica" },
  { id: 28, name: "Diego" },
  { id: 29, name: "Lorena" },
  { id: 30, name: "Raul" },
];

let showSlowTime = () => {
  let i = 0;

  let interval = setInterval(() => {
    const rondomIndex = Math.floor(Math.random() * listOfParticipants.length);
    if (i < listOfParticipants.length) {
      winnersList.textContent = listOfParticipants[rondomIndex].name;
      console.log(listOfParticipants[rondomIndex].name + " " + rondomIndex);
      
      
      i++;
    } else {
      clearInterval(interval);
    }
  }, 100);
};

// showSlowTime();
initApp();