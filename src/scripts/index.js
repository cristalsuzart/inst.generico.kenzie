const modal = document.querySelector(".modal");
const modalCloseButton = document.querySelector(".modal__close");
const openModalButtons = document.querySelectorAll(
  ".header__button, .faq__button"
);

openModalButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.showModal();
  });
});

modalCloseButton.addEventListener("click", () => {
  modal.close();
});

modal.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.close();
  }
});
