const keyboardContainer = document.querySelector("#keyboard-container");
const displayKey = document.querySelector("#display-key");
const openDisplay = keyboardContainer.querySelector("#open-display");

const display = document.querySelector("#display");

// Founction to toggle active class on display element
displayKey.addEventListener("click", () => {
  display.classList.toggle("active");
})

