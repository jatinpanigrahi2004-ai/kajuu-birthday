const cake = document.getElementById("cake");

const flames = document.querySelectorAll(".flame");
const smokes = document.querySelectorAll(".smoke");

let blown = false;

cake.addEventListener("click", ()=>{

    if(blown) return;

    blown = true;

    // Cake animation
    cake.style.transform="scale(1.08)";
    setTimeout(()=>{
        cake.style.transform="scale(1)";
    },300);

    // Hide flames
    flames.forEach(flame=>{
        flame.style.transition=".4s";
        flame.style.opacity="0";
    });

    // Show smoke
    smokes.forEach((smoke,index)=>{

        smoke.style.opacity="1";
        smoke.style.animation=`smokeRise 2s ease forwards`;

        smoke.style.animationDelay=`${index*0.2}s`;

    });

    // Show birthday message
    const wish=document.createElement("div");

    wish.innerHTML="🎉 HAPPY HAPPY BIRTHDAY<br>TO MY BEAUTIFUL GADHU 💖";

    wish.style.position="fixed";
    wish.style.top="50%";
    wish.style.left="50%";
    wish.style.transform="translate(-50%,-50%)";
    wish.style.background="rgba(255,255,255,.95)";
    wish.style.padding="35px 45px";
    wish.style.borderRadius="25px";
    wish.style.fontSize="38px";
    wish.style.fontWeight="bold";
    wish.style.color="#ff2f7d";
    wish.style.textAlign="center";
    wish.style.boxShadow="0 20px 60px rgba(0,0,0,.25)";
    wish.style.zIndex="999";
    wish.style.animation="pop .8s ease";

    document.body.appendChild(wish);

    // Fade to black
    setTimeout(()=>{

        document.body.style.transition="2s";
        document.body.style.opacity="0";

    },3500);

    // Go to ending page
    setTimeout(()=>{

        window.location.href="ending.html";

    },5500);

});