// =============================
// LOVEQUEST ❤️
// Part 1
// =============================

// Get all screens
const screens = document.querySelectorAll(".screen");

// Function to switch screens
function showScreen(id){

    screens.forEach(screen=>{
        screen.classList.remove("active");
    });

    document.getElementById(id).classList.add("active");

}

// =============================
// BACKGROUND MUSIC
// =============================

const music=document.getElementById("bgMusic");

// =============================
// BUTTON EVENTS
// =============================

document.getElementById("startBtn").addEventListener("click",()=>{

    music.play();

    showScreen("instructions");

});

document.getElementById("playBtn").addEventListener("click",()=>{

    showScreen("game");

    startGame();

});

document.getElementById("giftBtn").addEventListener("click",()=>{

    showScreen("envelopeScreen");

});

document.getElementById("envelope").addEventListener("click",()=>{

    showScreen("letterScreen");

    typeLetter();

});

document.getElementById("nextBtn").addEventListener("click",()=>{

    showScreen("finalScreen");

    launchConfetti();

});

// =============================
// GAME VARIABLES
// =============================

const gameArea=document.getElementById("gameArea");

const basket=document.getElementById("basket");

const scoreText=document.getElementById("score");

let score=0;

let gameRunning=false;

let gameInterval;

// =============================
// DRAG GIFT (Mobile)
// =============================

basket.addEventListener("touchmove",(e)=>{

    e.preventDefault();

    const rect=gameArea.getBoundingClientRect();

    let x=e.touches[0].clientX-rect.left-basket.offsetWidth/2;

    if(x<0) x=0;

    if(x>rect.width-basket.offsetWidth)

        x=rect.width-basket.offsetWidth;

    basket.style.left=x+"px";

});

// Desktop support too

basket.addEventListener("mousemove",(e)=>{

    if(e.buttons!==1) return;

    const rect=gameArea.getBoundingClientRect();

    let x=e.clientX-rect.left-basket.offsetWidth/2;

    if(x<0) x=0;

    if(x>rect.width-basket.offsetWidth)

        x=rect.width-basket.offsetWidth;

    basket.style.left=x+"px";

});
// =============================
// START GAME
// =============================

function startGame(){

    if(gameRunning) return;

    gameRunning=true;

    score=0;

    scoreText.innerHTML="❤️ 0 / 10";

    basket.style.left="160px";

    gameInterval=setInterval(createHeart,900);

}

// =============================
// CREATE HEART
// =============================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤️";

    const maxX=gameArea.clientWidth-40;

    heart.style.left=Math.random()*maxX+"px";

    heart.style.top="-40px";

    gameArea.appendChild(heart);

    let y=-40;

    const fall=setInterval(()=>{

        y+=5;

        heart.style.top=y+"px";

        const heartRect=heart.getBoundingClientRect();

        const basketRect=basket.getBoundingClientRect();

        // Collision Detection
        if(

            heartRect.bottom>=basketRect.top &&
            heartRect.left<basketRect.right &&
            heartRect.right>basketRect.left

        ){

            clearInterval(fall);

            heart.innerHTML="💖";

            heart.style.transform="scale(1.5)";

            score++;

            scoreText.innerHTML=`❤️ ${score} / 10`;

            setTimeout(()=>{

                heart.remove();

            },120);

            // WIN
            if(score>=10){

                clearInterval(gameInterval);

                gameRunning=false;

                setTimeout(()=>{

                    showScreen("winner");

                },700);

            }

            return;

        }

        // Missed
        if(y>gameArea.clientHeight){

            clearInterval(fall);

            heart.remove();

        }

    },20);

}
// =============================
// LOVE LETTER
// =============================

const message = `To My Purusha ❤️

If you're reading this...

You already caught my heart long ago.

Thank you for loving me.

Thank you for trusting me.

Thank you for staying.

Every smile.
Every laugh.
Every tear.
Every memory.

Has only made my love for you stronger.

No matter where life takes us...

I'll always choose you.

Forever.

❤️

Your Wifey,

Zaira ❤️`;

function typeLetter(){

    const box=document.getElementById("letterText");

    box.innerHTML="";

    let i=0;

    const typing=setInterval(()=>{

        box.innerHTML+=message.charAt(i);

        i++;

        if(i>=message.length){

            clearInterval(typing);

        }

    },35);

}

// =============================
// PHOTO SLIDESHOW
// =============================

const photos=[

"photos/photo1.jpg",

"photos/photo2.jpg",

"photos/photo3.jpg"

];

let currentPhoto=0;

setInterval(()=>{

    const slide=document.getElementById("slideshow");

    if(!slide) return;

    currentPhoto++;

    if(currentPhoto>=photos.length){

        currentPhoto=0;

    }

    slide.src=photos[currentPhoto];

},3000);

// =============================
// CONFETTI
// =============================

function launchConfetti(){

    if(typeof confetti==="undefined") return;

    confetti({

        particleCount:250,

        spread:180,

        origin:{y:0.6}

    });

}

// =============================
// FLOATING HEARTS
// =============================

const heartContainer=document.getElementById("hearts");

setInterval(()=>{

    const heart=document.createElement("div");

    heart.className="floating";

    heart.innerHTML=Math.random()>0.5 ? "❤️":"💖";

    heart.style.left=Math.random()*100+"%";

    heart.style.animationDuration=(5+Math.random()*4)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },9000);

},500);

// =============================
// SECRET MESSAGE
// =============================

setTimeout(()=>{

    const secret=document.getElementById("secretMessage");

    if(secret){

        secret.style.display="none";

    }

},1000);
// =============================
// LOVEQUEST ❤️
// PART 4 (Final)
// =============================

// -------- Sparkles --------

function createSparkle(){

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*window.innerWidth+"px";

    sparkle.style.top=Math.random()*window.innerHeight+"px";

    document.body.appendChild(sparkle);

    setTimeout(()=>{

        sparkle.remove();

    },2000);

}

setInterval(createSparkle,800);

// -------- Final Message --------

function showSecret(){

    const secret=document.getElementById("secretMessage");

    secret.style.display="flex";

    launchConfetti();

}

// Show secret after 8 seconds on final page
document.getElementById("nextBtn").addEventListener("click",()=>{

    setTimeout(showSecret,8000);

});

// -------- Fade Music --------

function fadeMusic(){

    let volume=music.volume;

    const fade=setInterval(()=>{

        if(volume>0){

            volume-=0.05;

            music.volume=volume;

        }else{

            clearInterval(fade);

            music.pause();

        }

    },250);

}

// Fade music when secret appears

document.getElementById("nextBtn").addEventListener("click",()=>{

    setTimeout(fadeMusic,7000);

});

// -------- Welcome Animation --------

const welcomeTitle=document.querySelector("#welcome h1");

setInterval(()=>{

    welcomeTitle.classList.toggle("glow");

},1200);

// -------- Floating Hearts Burst --------

function heartBurst(){

    for(let i=0;i<20;i++){

        const heart=document.createElement("div");

        heart.className="floating";

        heart.innerHTML="💖";

        heart.style.left=(45+Math.random()*10)+"%";

        heart.style.bottom="45%";

        heart.style.animationDuration=(2+Math.random()*2)+"s";

        document.getElementById("hearts").appendChild(heart);

        setTimeout(()=>{

            heart.remove();

        },4000);

    }

}

// Burst when gift opens
document.getElementById("giftBtn").addEventListener("click",heartBurst);

// -------- Ending --------

console.log("❤️ LoveQuest Loaded Successfully ❤️");