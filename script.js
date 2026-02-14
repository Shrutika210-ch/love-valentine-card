var modal = document.getElementById("greetingPopup");
var span = document.getElementsByClassName("close-btn")[0];
var openBtn = document.getElementById("openCardBtn");
var initialMessage = document.getElementById("initial-message");
var loveLines = document.querySelectorAll(".love-line");

openBtn.onclick = function() {
    initialMessage.style.display = "none";
    modal.style.display = "block";

    loveLines.forEach((line, index) => {
        line.style.animationDelay = (index * 0.6) + "s";
    });

    startHearts();
};

span.onclick = function() {
    modal.style.display = "none";
};

window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
};

function startHearts() {
    setInterval(() => {
        var heart = document.createElement("div");
        heart.className = "heart";
        heart.innerHTML = "❤️";
        heart.style.left = Math.random() * window.innerWidth + "px";
        heart.style.animationDuration = (5 + Math.random() * 5) + "s";
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 8000);
    }, 500);
}
