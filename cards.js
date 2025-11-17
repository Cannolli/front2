document.querySelectorAll(".expandible").forEach(card => {
    card.addEventListener("click", () => {
        card.classList.toggle("expand");
    });
});
