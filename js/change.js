const chsngesize = document.getElementById("chsngesize");
const changebgc = document.getElementById("changebgc");
const text = document.getElementById("text");

function textch() {
    text.innerText = "text changed with onclick"
}

chsngesize.addEventListener("click" , function () {
    text.style.color = "red";
    text.innerText = "text changed with addeventlistener"
})

changebgc.onclick = function () {
    text.style.backgroundColor = "blue"
}