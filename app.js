let gameSeq=[];
let userSeq=[];
let btns=["yellow","red","purple","green"];
let level=0;
let started=false;
let highestScore=localStorage.getItem("highestScore") || 0;

let h2=document.querySelector("h2");
let highestScoreDisplay=document.querySelector("#highestScore");
highestScoreDisplay.innerText=highestScore;

document.addEventListener("keypress",function(){
    if(started==false) {
        console.log("Game Started");
        started=true;

        levelUp();
    }
});

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },200);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function(){
        btn.classList.remove("userflash");
    },200);
}

function levelUp() {
    userSeq=[];
    level++;
    h2.innerText=`Level ${level}`;
    
    let randIdx=Math.floor(Math.random()*3);
    let randColor=btns[randIdx];
    let randBtn=document.querySelector(`.${randColor}`);
    // console.log(randIdx)
    // console.log(randBtn);
    // console.log(randColor);    
    gameSeq.push(randColor);
    console.log(gameSeq);
    gameFlash(randBtn);
}

function checkSeq(idx) {
    if(userSeq[idx]===gameSeq[idx]) {
        if(userSeq.length===gameSeq.length) {
            setTimeout(levelUp,1000);
        }
    }
    else {
        if(level > highestScore) {
            highestScore=level;
            localStorage.setItem("highestScore",highestScore);
            highestScoreDisplay.innerText=highestScore;
        }
        h2.innerHTML=`Game Over! Your score was <b>${level}</b>. <br>Press Any Key to Restart`;
        document.querySelector("body").classList.add("game-over");
        setTimeout(function(){
            document.querySelector("body").classList.remove("game-over");
        },150);
        gameSeq=[];
        userSeq=[];
        level=0;
        started=false;
    }
}

function btnPress() {
    // console.log(this);
    let btn=this;
    userFlash(btn);

    userColor=btn.getAttribute("id");
    userSeq.push(userColor);

    checkSeq(userSeq.length-1);
}

let allBtns=document.querySelectorAll(".btn");
for(btn of allBtns) {
    btn.addEventListener("click",btnPress);
}

let resetBtn=document.querySelector("#resetBtn");
resetBtn.addEventListener("click",function(){
    highestScore=0;
    localStorage.setItem("highestScore",0);
    highestScoreDisplay.innerText=0;
    gameSeq=[];
    userSeq=[];
    level=0;
    started=false;
    h2.innerText="Press any key to start the game.";
    document.querySelector("body").classList.remove("game-over");
});