function checkPassword() {

    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if(password === "1807"){

        message.style.color = "#7CFFB2";
        message.innerHTML = "💖 Welcome My Gadhu 💖";

        setTimeout(function(){

            window.location.href = "welcome.html";

        },1500);

    }else{

        message.style.color = "#ff4d6d";
        message.innerHTML = "❌ Wrong Password";

    }

}