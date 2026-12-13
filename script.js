document.getElementById("year").textContent = new Date().getFullYear();
document.querySelectorAll(".request-button").forEach((button) => {
  button.addEventListener("click", () => {
    const item = button.dataset.item;
    const message = `Hello Denis, I am interested in the ${item} template. Please share the available options, format and price.`;
    window.open(`https://wa.me/254700004163?text=${encodeURIComponent(message)}`, "_blank", "noopener");
  });
});
