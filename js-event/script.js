const button = document.querySelector("#btn");
const title = document.querySelector("#title");

button.addEventListener("click", function(){
    title.style.color = "red";
});

button.addEventListener("click", function(){
    button.style.background = "blue";
    button.style.border = "none";
    button.style.color = "white";
});