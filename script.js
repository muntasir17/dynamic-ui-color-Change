let scrollRevealOption = {
    distance: "15px",
    duration: 400,
};
ScrollReveal().reveal(".conta", {
    ...scrollRevealOption,
    origin: "top",
});
ScrollReveal().reveal(".conta", {
     ...scrollRevealOption,
     delay: 400,
});

let coloCOder = [
    {hex : "#3498db"},
    {hex : "#e91e63"},
    {hex : "#2ecc71"},
    {hex : "#9b59b6"},
    {hex : "#f1c40f"},
]
let folowBtn = document.querySelector(".folowBtn");
let messageText = document.querySelector(".messageText");
let folowingText = document.querySelector(".folowingText");
let folowerText = document.querySelector(".folowerText");
let names = document.querySelector(".names");
let divBgcolor = document.querySelector(".divBgcolor");
let btns = document.querySelectorAll(".btn")
btns.forEach((key,index)=>{
key.addEventListener("click",()=>{
folowBtn.style.backgroundColor = coloCOder[index].hex;
messageText.style.color = coloCOder[index].hex;
messageText.style.border = coloCOder[index].hex;
folowingText.style.color = coloCOder[index].hex;
folowerText.style.color = coloCOder[index].hex;
names.style.color = coloCOder[index].hex;
divBgcolor.style.backgroundColor = coloCOder[index].hex;
});
});



