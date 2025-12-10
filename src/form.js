import { popup } from "./popup.js";

const handlerForm = (e) => {
  e.preventDefault();
  const name = document.querySelector("#participants").value;
  const formGroup = e.target.parentElement;


  if (!name.trim()) {
    popup({
      type: "error",
      message: "Error: El nombre no puede estar vacío",
      duration: 500,
    });
    return false;
  }

  const p = document.createElement("p");
  console.log(formGroup);
  
  let count = formGroup.querySelectorAll("p").length + 1;
  p.textContent = `${count} - ${name}`;

  popup({
    type: "success",
    message: "Participante agregado con éxito",
    duration: 500,
  });

  formGroup.appendChild(p);
  formGroup.parentElement.reset();
  return { id: count, name};
};

export default handlerForm;
