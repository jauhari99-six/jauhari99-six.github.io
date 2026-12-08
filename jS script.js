const button = document.getElementById("hellobutton");
const intro = document.getElementById("introduction");

button.addEventListener("click", function() {
    intro.textContent = "Hello! Thanks for visiting my page!";
});