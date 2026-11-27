// This selects the class names
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

//This listens for clicks
hamburger.addEventListener("click", 
    function() {
        //Tis shows the navigation menu
        navLinks.classList.toggle(
            "show-menu"
        );
    }
)