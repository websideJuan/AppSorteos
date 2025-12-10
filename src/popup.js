export const popup = ({ type, message, duration }) => {
  const popupContainer = document.createElement("div");
  popupContainer.classList.add("popup", `popup--${type}`);
  popupContainer.innerHTML = `
    <div class="popup-content">
      <p class="popup-message">${message}</p>
    </div>
    `;
  document.body.appendChild(popupContainer);

  setTimeout(() => {
    popupContainer.remove();
  }, duration || 3000);
};
