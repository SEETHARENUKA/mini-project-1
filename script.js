let username = localStorage.getItem("username");

if(username){
    document.addEventListener("DOMContentLoaded", function(){
        let welcome = document.getElementById("welcome");

        if(welcome){
            welcome.innerText = "Welcome, " + username + "!";
        }
    });
}
function searchMovie(){

let input =
document
.getElementById("searchInput")
.value
.toLowerCase();

let cards =
document.querySelectorAll(
".movie-card"
);

let found = false;

cards.forEach(card=>{

let title =
card.querySelector("h2")
.innerText
.toLowerCase();

if(title.includes(input)){

card.style.display="block";
found = true;

}
else{

card.style.display="none";

}

});

if(!found){

alert("Movie Not Found");

}

}

function clearSearch(){

document
.getElementById("searchInput")
.value="";

let cards =
document.querySelectorAll(
".movie-card"
);

cards.forEach(card=>{

card.style.display="block";

});

}
function logout(){

localStorage.removeItem("username");

window.location.href = "signup.html";

}