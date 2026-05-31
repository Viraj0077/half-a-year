function createHeart(){

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random()*100 + "vw";

    heart.style.animationDuration =
        Math.random()*3 + 3 + "s";

    document.querySelector(".hearts")
        .appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },6000);
}

setInterval(createHeart,300);

function openLetter(){
    document
      .querySelector(".envelope")
      .classList.toggle("open");
}
function playMusic() {
    document.getElementById("bgMusic").play();
}
const music = document.getElementById("bgMusic");
music.volume = 0.75; // 20% volume