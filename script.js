// Mobile Menu

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Scroll Top Button

const scrollBtn = document.getElementById("scrollTopBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        scrollBtn.style.display = "block";
    }
    else{
        scrollBtn.style.display = "none";
    }

});

scrollBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// Navbar Active Link

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if(pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }

    });

});

// Fade Animation

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.style.opacity="1";
            entry.target.style.transform="translateY(0)";

        }

    });

});

const hiddenElements = document.querySelectorAll(
".gallery-item,.contact-card,.feature,.card"
);

hiddenElements.forEach(el=>{

    el.style.opacity="0";
    el.style.transform="translateY(40px)";
    el.style.transition="all 0.8s ease";

    observer.observe(el);

});

window.addEventListener("scroll",function(){

    const nav=document.querySelector("nav");

    if(window.scrollY>50){
        nav.style.boxShadow="0 5px 15px rgba(0,0,0,0.2)";
    }
    else{
        nav.style.boxShadow="none";
    }

});

const btn=document.getElementById("scrollTopBtn");

window.onscroll=function(){

    if(document.documentElement.scrollTop>300){
        btn.style.display="block";
    }
    else{
        btn.style.display="none";
    }

};

btn.onclick=function(){

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

};

window.addEventListener("scroll", () => {
    document.querySelectorAll(".reveal").forEach(el => {
        const top = el.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){
            el.classList.add("active");
        }
    });
});

