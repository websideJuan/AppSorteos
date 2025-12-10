import { popup } from "./popup.js";

const handlerForm = (e) => {
  e.preventDefault();
  const name = document.querySelector("#participants").value;
  const formGroup = e.target.querySelector(".form-group");

  if (name.trim() === "") {
    popup({
      type: "error",
      message: "Error al agregar participante",
      duration: 500,
    });
    return false;
  }

  if (!name.trim()) {
    return false;
  }

  const p = document.createElement("p");
  let count = formGroup.querySelectorAll("p").length + 1;
  p.textContent = `${count} - ${name}`;
  popup({
    type: "success",
    message: "Participante agregado con éxito",
    duration: 500,
  });

  formGroup.appendChild(p);
  e.target.reset();
  return true;
};

export default handlerForm;
