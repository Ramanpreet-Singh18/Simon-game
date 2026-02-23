let gameSeq = [];
let userSeq = [];
let highScore = Number(localStorage.getItem("highScore"))|| 0;
let h2 = document.querySelector("h2");
let started = false;
let level = 0;
let btns = ["yellow", "red", "purple", "green"];
let allBtns = document.querySelectorAll(".btn");
let body = document.querySelector("body");
let highScoreDisplay = document.querySelector("#highScore");
highScoreDisplay.innerText = highScore;


document.addEventListener("keypress", function () {
  if (started == false) {
    console.log("game started");
    started = true;
    levelUp();
  }
});
function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250);
}

function userFlash(btn) {
  btn.classList.add("userFlash");
  setTimeout(function () {
    btn.classList.remove("userFlash");
  }, 250);
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `level ${level}`;
  let randIdx = Math.floor(Math.random() * 4);
  let randColor = btns[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);
  gameSeq.push(randColor);
  console.log(gameSeq);
  gameFlash(randBtn);
}

function checkAns(idx) {
  if (gameSeq[idx] == userSeq[idx]) {
    if (gameSeq.length == userSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
    if (level > highScore) {
      highScore = level;
      localStorage.setItem("highScore", highScore);
      highScoreDisplay.innerText = highScore;
    }
    h2.innerHTML = `Game Over! your score was <b>${level}</b> </br>Press any key to start again.`;
    GameoverFlash(body);
    reset();
  }
}

function btnPress() {
  let btn = this;
  userFlash(btn);

  userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
}
function GameoverFlash(body) {
  body.classList.add("over");
  setTimeout(function () {
    body.classList.remove("over");
  }, 150);
}
