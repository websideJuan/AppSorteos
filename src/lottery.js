import { popup } from "./popup.js";
export const showSlowTime = (listOfParticipants) => {
  let i = 0;

  let interval = setInterval(() => {
    const rondomIndex = Math.floor(Math.random() * listOfParticipants.length);
    if (i < listOfParticipants.length) {
      
      popup({
        type: "info",
        message: listOfParticipants[rondomIndex].name,
        duration: 1000,
      });

      i++;
    } else {
      clearInterval(interval);
    }
  }, 100);
};
