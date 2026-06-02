const gameArea = document.getElementById("gameArea");
const player = document.getElementById("player");

const scoreDisplay = document.getElementById("score");
const livesDisplay = document.getElementById("lives");

let score = 0;
let lives = 3;

let playerX = 280;

document.addEventListener("keydown", (e) => {

    if(e.key === "ArrowLeft"){
        playerX -= 25;
    }

    if(e.key === "ArrowRight"){
        playerX += 25;
    }

    if(playerX < 0) playerX = 0;
    if(playerX > 560) playerX = 560;

    player.style.left = playerX + "px";
});

function createItem(){

    const item = document.createElement("div");
    item.classList.add("item");

    const sustainable = Math.random() > 0.4;

    item.innerHTML = sustainable ? "🌱" : "🛢️";

    item.dataset.type = sustainable ? "good" : "bad";

    item.style.left = Math.random() * 560 + "px";
    item.style.top = "0px";

    gameArea.appendChild(item);

    let position = 0;

    const fall = setInterval(() => {

        position += 5;
        item.style.top = position + "px";

        const itemX = parseInt(item.style.left);

        if(
            position > 430 &&
            itemX > playerX - 30 &&
            itemX < playerX + 50
        ){

            if(item.dataset.type === "good"){
                score++;
                scoreDisplay.textContent = score;
            }else{
                lives--;
                livesDisplay.textContent = lives;
            }

            item.remove();
            clearInterval(fall);

            checkGame();
        }

        if(position > 500){
            item.remove();
            clearInterval(fall);
        }

    }, 30);
}

function checkGame(){

    if(score >= 20){
        alert("🌱 Parabéns! Você tornou sua fazenda sustentável!");
        location.reload();
    }

    if(lives <= 0){
        alert("❌ Sua fazenda sofreu impactos ambientais!");
        location.reload();
    }
}

setInterval(createItem, 1000);