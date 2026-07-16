// =========================================
// ELEMENTS
// =========================================

const stars = document.getElementById("stars");
const hearts = document.getElementById("hearts");
const particles = document.getElementById("particles");

const popup = document.getElementById("popup");
const message = document.getElementById("message");
const fade = document.getElementById("fade");
const final = document.getElementById("final");

// =========================================
// CREATE STARS
// =========================================

for(let i=0;i<220;i++){

    const star=document.createElement("div");

    star.className="star";

    const size=Math.random()*3+1;

    star.style.width=size+"px";
    star.style.height=size+"px";

    star.style.left=Math.random()*100+"vw";
    star.style.top=Math.random()*100+"vh";

    star.style.opacity=Math.random();

    stars.appendChild(star);

    star.animate(

        [

            {opacity:.2},

            {opacity:1},

            {opacity:.2}

        ],

        {

            duration:1500+Math.random()*5000,

            iterations:Infinity,

            easing:"ease-in-out"

        }

    );

}

// =========================================
// FLOATING HEARTS
// =========================================

function createHeart(){

    const heart=document.createElement("div");

    heart.className="heart";

    heart.innerHTML="❤";

    heart.style.left=Math.random()*100+"vw";

    heart.style.bottom="-30px";

    hearts.appendChild(heart);

    const drift=(Math.random()*140)-70;

    const duration=7000+Math.random()*4000;

    heart.animate(

        [

            {

                transform:"translate(0,0) scale(.8)",

                opacity:0

            },

            {

                opacity:1,

                offset:.1

            },

            {

                transform:`

                translate(${drift}px,-115vh)

                rotate(${360+Math.random()*180}deg)

                scale(1.4)

                `,

                opacity:0

            }

        ],

        {

            duration:duration,

            easing:"linear"

        }

    );

    setTimeout(()=>{

        heart.remove();

    },duration);

}

setInterval(createHeart,320);

// =========================================
// GLOW PARTICLES
// =========================================

function createParticle(){

    const p=document.createElement("div");

    p.className="particle";

    const size=Math.random()*5+2;

    p.style.width=size+"px";
    p.style.height=size+"px";

    p.style.left=(42+Math.random()*16)+"vw";

    p.style.top=(35+Math.random()*28)+"vh";

    particles.appendChild(p);

    const x=(Math.random()*120)-60;

    const y=(Math.random()*120)-60;

    p.style.setProperty("--x",x+"px");

    p.style.setProperty("--y",y+"px");

    p.animate(

        [

            {

                transform:"translate(0,0) scale(.2)",

                opacity:0

            },

            {

                opacity:1,

                offset:.2

            },

            {

                transform:`translate(${x}px,${y}px) scale(1)`,

                opacity:0

            }

        ],

        {

            duration:2500+Math.random()*2500,

            easing:"ease-out"

        }

    );

    setTimeout(()=>{

        p.remove();

    },4500);

}

setInterval(createParticle,90);

// =========================================
// POPUP
// =========================================

setTimeout(()=>{

    popup.style.animation="popupShow 1.4s forwards";

},800);

setTimeout(()=>{

    popup.style.animation="popupHide 1.5s forwards";

},6500);

// =========================================
// MESSAGE
// =========================================

const lines = [

    "Every smile of yours...",

    "makes someone's day brighter.",

    "You deserve",

    "every happiness this world can offer.",

    "May today bring you",

    "beautiful memories, endless laughter,",

    "and all the love your heart can hold. ❤️"

];

function sleep(ms){

    return new Promise(resolve=>setTimeout(resolve,ms));

}

async function showMessages(){

    await sleep(7600);

    for(const text of lines){

        const p=document.createElement("p");

        message.appendChild(p);

        p.classList.add("show");

        for(const ch of text){

            p.textContent+=ch;

            await sleep(35);

        }

        await sleep(900);

    }

}

showMessages();

// =========================================
// SLOW CAMERA ZOOM
// =========================================

const scene=document.getElementById("scene");

setTimeout(()=>{

    scene.animate(

        [

            {

                transform:"scale(1)"

            },

            {

                transform:"scale(1.15)"

            }

        ],

        {

            duration:14000,

            easing:"ease-in-out",

            fill:"forwards"

        }

    );

},10000);

// =========================================
// EXTRA STAR FLASHES
// =========================================

setInterval(()=>{

    const list=document.querySelectorAll(".star");

    if(list.length===0) return;

    const s=list[Math.floor(Math.random()*list.length)];

    s.animate(

        [

            {transform:"scale(1)"},

            {transform:"scale(2.3)"},

            {transform:"scale(1)"}

        ],

        {

            duration:700

        }

    );

},400);

// =========================================
// FINAL FADE
// =========================================

setTimeout(()=>{

    fade.classList.add("show");

},26000);

// =========================================
// THANK YOU
// =========================================

setTimeout(()=>{

    final.classList.add("show");

},30000);

// =========================================
// HEART BURST
// =========================================

setTimeout(()=>{

    for(let i=0;i<60;i++){

        setTimeout(createHeart,i*70);

    }

},25000);

// =========================================
// PARTICLE BURST
// =========================================

setTimeout(()=>{

    for(let i=0;i<120;i++){

        setTimeout(createParticle,i*25);

    }

},24800);

// =========================================
// END
// =========================================