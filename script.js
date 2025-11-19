let hamburger = document.getElementById("hamburger");
let navLinks = document.getElementById("navLinks");

hamburger.onclick = function(){
    navLinks.style.display = navLinks.style.display === "flex" ? "none" : "flex"
}