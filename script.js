// ===========================
// Dark / Light Mode
// ===========================

const themeBtn = document.querySelector(".theme");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        themeBtn.innerHTML='<i class="fa-solid fa-sun"></i>';

    }

    else{

        themeBtn.innerHTML='<i class="fa-solid fa-moon"></i>';

    }

});

// ===========================
// Scroll To Top
// ===========================

const topBtn=document.getElementById("topBtn");

window.onscroll=function(){

    if(document.documentElement.scrollTop>300){

        topBtn.style.display="block";

    }

    else{

        topBtn.style.display="none";

    }

}

topBtn.onclick=function(){

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

};

// ===========================
// Active Navbar
// ===========================

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

const sectionHeight=section.clientHeight;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")=="#"+current){

link.classList.add("active");

}

});

});

// ===========================
// Typing Effect
// ===========================

const textArray=[

"Frontend Developer",

"Java Developer",

"Python Programmer",

"Web Designer"

];

let index=0;

const role=document.querySelector(".hero-left h2");

setInterval(()=>{

index++;

if(index>=textArray.length){

index=0;

}

role.textContent=textArray[index];

},2500);

// ===========================
// Fade Animation
// ===========================

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity=1;

entry.target.style.transform="translateY(0)";

}

});

});

document.querySelectorAll(".project-card,.skill-card,.certificate-card,.education-card,.about-image,.about-content").forEach(el=>{

el.style.opacity="0";

el.style.transform="translateY(60px)";

el.style.transition="1s";

observer.observe(el);

});

// ===========================
// Contact Form
// ===========================

const form=document.querySelector("form");

form.addEventListener("submit",function(e){

e.preventDefault();

alert("Thank you! Your message has been received.");

form.reset();

});