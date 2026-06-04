const giftBox = document.getElementById("giftBox");
const hiddenMessage = document.getElementById("hiddenMessage");

giftBox.addEventListener("click", () => {
    hiddenMessage.classList.add("show");
    createConfetti();
});

function createBalloon() {
    const balloon = document.createElement("div");

    balloon.classList.add("balloon");

    const balloons = ["🎈","🎈","🎈","🎉","⭐"];

    balloon.innerHTML =
        balloons[Math.floor(Math.random()*balloons.length)];

    balloon.style.left = Math.random()*100 + "vw";

    balloon.style.animationDuration =
        (Math.random()*5+5)+"s";

    document.body.appendChild(balloon);

    setTimeout(() => {
        balloon.remove();
    },10000);
}

setInterval(createBalloon,500);

function createSparkle(){
    const sparkle=document.createElement("div");

    sparkle.classList.add("sparkle");
    sparkle.innerHTML="✨";

    sparkle.style.left=Math.random()*100+"vw";
    sparkle.style.top=Math.random()*100+"vh";

    document.body.appendChild(sparkle);

    setTimeout(()=>{
        sparkle.remove();
    },2000);
}

setInterval(createSparkle,200);

function createConfetti(){

    const colors=[
        "#ff0000",
        "#00ff00",
        "#0000ff",
        "#ffff00",
        "#ff00ff",
        "#00ffff"
    ];

    for(let i=0;i<200;i++){

        const confetti=document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left=Math.random()*100+"vw";

        confetti.style.background=
            colors[Math.floor(Math.random()*colors.length)];

        confetti.style.animationDuration=
            (Math.random()*3+2)+"s";

        document.body.appendChild(confetti);

        setTimeout(()=>{
            confetti.remove();
        },5000);
    }
}
