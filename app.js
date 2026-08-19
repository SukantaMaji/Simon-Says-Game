let gameSeq = [];
let userSeq = [];

let btns = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;

let highestScore = 0;
let btnContainer = document.querySelector(".btn-container");
let highScoreDisplay = document.createElement("h3");
highScoreDisplay.style.fontSize = '25px'
highScoreDisplay.innerText = "Highest Score: 0";
btnContainer.prepend(highScoreDisplay);


let h2 = document.querySelector("h2");
// let highestScore = document.querySelector('.high-score');

document.addEventListener("keypress", function () {
  setTimeout(() => {
    if (started == false) {
      started = true;
      levelUp();
    }
  }, 700);
});

function btnFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 250); // White Color removes after 250ms or 0.25sec
}

function levelUp() {
  userSeq = [];
  level++;
  h2.innerText = `Level: ${level}`;

  let randIdx = Math.floor(Math.random() * btns.length);
  let randColor = btns[randIdx]; // generate Random Colors
  gameSeq.push(randColor); // Add Color into the empty Array(gameSeq)
  let randBtn = document.querySelector(`.${randColor}`);
  btnFlash(randBtn);
}

function checkAns(idx) {
  if (gameSeq[idx] == userSeq[idx]) {
    if (userSeq.length == gameSeq.length) {
      setTimeout(levelUp, 1000);
    }
  } else {
        let sound = new Audio('Wrong.mp3');
        sound.play();
        h2.innerHTML = `!!Game Over Your Score is <strong>${level}<strong/> <br>Press any key to Start!!`;
        document.querySelector('body').style.backgroundColor = 'red';
        setTimeout(()=>{
            document.querySelector('body').style.backgroundColor = 'white';
        }, 1000);
        reset();
    }
}

function btnPress() {
  let btn = this;
  btnFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAns(userSeq.length - 1);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
  btn.addEventListener("click", btnPress);
}

function reset() {
  if (level > highestScore) {
    highestScore = level;
    highScoreDisplay.innerText = `Highest Score: ${highestScore}`;
  }
  started = false;
  gameSeq = [];
  userSeq = [];
  
  level = 0;
}
