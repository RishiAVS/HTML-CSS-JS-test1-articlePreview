const shareBtn = document.querySelector(".share-icon__container");

const footer = document.querySelector(".card__footer");

shareBtn.addEventListener("click", () => {
    footer.classList.toggle("active")
})