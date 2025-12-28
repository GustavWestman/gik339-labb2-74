const checkbox = document.getElementById("divStyle");
const button = document.getElementById("btn");
const body = document.getElementById("body");
const resultBox = document.getElementById("resultBox");

const colorInput = document.getElementById("color");
const contentInput = document.getElementById("content");

function eventlyssnaren(e) {
  resultBox.innerHTML = contentInput.value;
}

contentInput.addEventListener("input", eventlyssnaren);

function change(e) {
  resultBox.style.backgroundColor = colorInput.value;
  console.log("Resultbox color changed");
}

checkbox.addEventListener("change", change);

button.addEventListener("click", function () {
  resultBox.innerHTML = "";
  console.log("Cleared");
});
