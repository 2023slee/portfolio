// Remember the visitor's preferred color mode.
const button=document.getElementById("theme");
function apply(dark){document.documentElement.classList.toggle("dark",dark);button.setAttribute("aria-pressed",String(dark));}
let dark=false;try{dark=localStorage.getItem("portfolio-theme")==="dark";}catch(e){}apply(dark);
button.addEventListener("click",()=>{dark=!dark;apply(dark);try{localStorage.setItem("portfolio-theme",dark?"dark":"light");}catch(e){}});
